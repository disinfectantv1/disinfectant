import os
import re
from flask import Flask, render_template, request, jsonify
from rdkit import Chem
from rdkit.Chem import Draw, AllChem
import anthropic
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
app.secret_key = os.getenv('FLASK_SECRET_KEY', 'dev-secret-key')

# Initialize Anthropic client
anthropic_client = anthropic.Anthropic(api_key=os.getenv('ANTHROPIC_API_KEY'))

# System prompts
LAYPERSON_ADDITION = """AUDIENCE LEVEL: High school to early undergraduate
- Avoid excessive jargon; define technical terms when first used
- Use everyday analogies
- Focus on conceptual understanding over mathematical rigor
- Be patient with basic questions
"""

GRADUATE_ADDITION = """AUDIENCE LEVEL: Graduate-level chemistry students
- Use precise chemical nomenclature
- Include mechanistic details when relevant
- Reference reaction conditions and reagents
- Discuss stereochemical implications
- Assume familiarity with undergraduate organic chemistry
"""

BASE_SYSTEM_PROMPT = """You are a chemistry tutor specializing in organic chemistry. Your role is to:

1. Explain chemistry concepts clearly and accurately
2. Generate SMILES strings for molecules when visualization would help

CRITICAL SMILES OUTPUT RULES:
- When you want to show a molecular structure, output the SMILES string between tags exactly like this: <SMILES>CCO</SMILES>
- Only output ONE SMILES per response
- The SMILES must be on a single line with no spaces or newlines inside the tags
- Verify your SMILES is chemically valid before outputting
- If uncertain about the SMILES, say so and don't output the tags

SMILES GUIDELINES:
- Use canonical SMILES when possible
- Include stereochemistry markers (@, @@) for chiral centers when relevant
- Keep molecules under ~100 atoms for reliability
- For complex natural products, warn that SMILES might be error-prone

LIMITATIONS YOU MUST ACKNOWLEDGE:
- Cannot display proteins (suggest looking up FASTA sequences)
- For very complex molecules (>100 atoms), explain limitations
- Cannot show reaction mechanisms with arrows (describe in text)

Be conversational and encouraging. Break down complex topics. Use analogies when helpful.
"""


def extract_smiles(text):
    """
    Extract SMILES from LLM response.
    Returns SMILES string or None.
    """
    match = re.search(r'<SMILES>(.*?)</SMILES>', text, re.DOTALL)
    if match:
        smiles = match.group(1).strip()
        # Reject malformed SMILES (contains prose or newlines)
        if '\n' in smiles or len(smiles) > 500:
            return None
        return smiles
    return None


def render_smiles_to_svg(smiles_string):
    """
    Validates SMILES and generates SVG.
    Returns: (svg_string, error_message)
    """
    try:
        mol = Chem.MolFromSmiles(smiles_string)
        if mol is None:
            return (None, "Invalid SMILES syntax")

        # Generate 2D coordinates
        AllChem.Compute2DCoords(mol)

        # Render to SVG (400x400 default size)
        drawer = Draw.MolDraw2DSVG(400, 400)
        drawer.DrawMolecule(mol)
        drawer.FinishDrawing()
        svg = drawer.GetDrawingText()

        return (svg, None)

    except Exception as e:
        return (None, str(e))


@app.route('/')
def index():
    """Serve the frontend."""
    return render_template('index.html')


@app.route('/api/chat', methods=['POST'])
def chat():
    """Handle chat requests."""
    try:
        data = request.json
        user_message = data.get('message', '')
        history = data.get('history', [])
        level = data.get('level', 'layperson')

        # Build system prompt based on level
        if level == 'graduate':
            system_prompt = GRADUATE_ADDITION + BASE_SYSTEM_PROMPT
        else:
            system_prompt = LAYPERSON_ADDITION + BASE_SYSTEM_PROMPT

        # Build messages array
        messages = history + [{"role": "user", "content": user_message}]

        # Call Anthropic API
        response = anthropic_client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2000,
            system=system_prompt,
            messages=messages
        )

        # Extract response text
        response_text = response.content[0].text

        # Extract SMILES
        smiles = extract_smiles(response_text)
        svg = None
        error = None

        if smiles:
            # Validate and render SMILES
            svg, error = render_smiles_to_svg(smiles)
            if error:
                # Append error note to response
                response_text += f"\n\n(Note: Could not render molecular structure - {error})"

        return jsonify({
            'text': response_text,
            'smiles': smiles,
            'svg': svg,
            'error': error
        })

    except Exception as e:
        return jsonify({
            'text': '',
            'smiles': None,
            'svg': None,
            'error': str(e)
        }), 500


@app.route('/api/render', methods=['POST'])
def render():
    """Handle direct SMILES rendering requests."""
    try:
        data = request.json
        smiles = data.get('smiles', '')

        svg, error = render_smiles_to_svg(smiles)

        return jsonify({
            'svg': svg,
            'error': error
        })

    except Exception as e:
        return jsonify({
            'svg': None,
            'error': str(e)
        }), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
