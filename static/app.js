// State
let conversationHistory = [];

// DOM elements
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const moleculeDisplay = document.getElementById('molecule-display');

// Get selected level
function getLevel() {
    const levelRadio = document.querySelector('input[name="level"]:checked');
    return levelRadio ? levelRadio.value : 'layperson';
}

// Add message to chat
function addMessage(text, isUser) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'ai'}`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show loading indicator
function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.id = 'loading-indicator';
    loadingDiv.innerHTML = '<div class="spinner"></div><span>Thinking...</span>';
    chatMessages.appendChild(loadingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Remove loading indicator
function removeLoading() {
    const loadingDiv = document.getElementById('loading-indicator');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// Send message
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // Add user message to UI and history
    addMessage(message, true);
    conversationHistory.push({ role: 'user', content: message });

    // Clear input and disable button
    userInput.value = '';
    sendBtn.disabled = true;
    showLoading();

    try {
        // Send request to backend
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                history: conversationHistory.slice(0, -1), // Exclude the current message
                level: getLevel()
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        removeLoading();

        if (data.error && !data.text) {
            // Complete error
            addMessage(`Error: ${data.error}`, false);
        } else {
            // Strip SMILES tags from display text
            const displayText = data.text.replace(/<SMILES>.*?<\/SMILES>/g, '');

            // Add AI message to UI and history
            addMessage(displayText, false);
            conversationHistory.push({ role: 'assistant', content: data.text });

            // Update molecule display if SVG is present
            if (data.svg) {
                moleculeDisplay.innerHTML = data.svg;
            }
        }

    } catch (error) {
        removeLoading();
        addMessage(`Error: ${error.message}`, false);
        console.error('Error:', error);
    } finally {
        // Re-enable button and focus input
        sendBtn.disabled = false;
        userInput.focus();
    }
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Focus input on page load
window.addEventListener('DOMContentLoaded', () => {
    userInput.focus();
});
