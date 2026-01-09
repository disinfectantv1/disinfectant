class TTSController {
    constructor() {
        this.synth = window.speechSynthesis;
        this.utterance = null;
        this.isPlaying = false;
        this.isPaused = false;
        this.currentParagraphIndex = 0;
        this.paragraphs = [];
        this.currentVoice = null;
        this.voices = [];
        this.rate = 1;
        this.volume = 1;
        this.onProgressUpdate = null;
    }

    async init() {
        return new Promise((resolve) => {
            const loadVoices = () => {
                this.voices = this.synth.getVoices();

                const preferredVoices = [
                    'Samantha',
                    'Google US English',
                    'Google UK English Female',
                    'Microsoft Zira Desktop',
                    'Microsoft David Desktop'
                ];

                for (const voiceName of preferredVoices) {
                    const voice = this.voices.find(v => v.name.includes(voiceName));
                    if (voice) {
                        this.currentVoice = voice;
                        break;
                    }
                }

                if (!this.currentVoice && this.voices.length > 0) {
                    const englishVoice = this.voices.find(v => v.lang.startsWith('en'));
                    this.currentVoice = englishVoice || this.voices[0];
                }

                resolve();
            };

            if (this.synth.getVoices().length > 0) {
                loadVoices();
            } else {
                this.synth.addEventListener('voiceschanged', loadVoices);
            }
        });
    }

    getVoices() {
        return this.voices.filter(voice => voice.lang.startsWith('en'));
    }

    setVoice(voiceURI) {
        const voice = this.voices.find(v => v.voiceURI === voiceURI);
        if (voice) {
            this.currentVoice = voice;
        }
    }

    setRate(rate) {
        this.rate = parseFloat(rate);
    }

    setVolume(volume) {
        this.volume = parseFloat(volume) / 100;
    }

    loadText(text) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/html');

        const textElements = doc.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li');
        this.paragraphs = Array.from(textElements)
            .map(el => ({
                text: el.textContent.trim(),
                element: el
            }))
            .filter(p => p.text.length > 0);

        this.currentParagraphIndex = 0;
    }

    play() {
        if (this.paragraphs.length === 0) {
            console.error('No text loaded');
            return;
        }

        if (this.isPaused) {
            this.synth.resume();
            this.isPaused = false;
            this.isPlaying = true;
            return;
        }

        if (this.isPlaying) {
            return;
        }

        this.isPlaying = true;
        this.speakParagraph();
    }

    speakParagraph() {
        if (this.currentParagraphIndex >= this.paragraphs.length) {
            this.stop();
            return;
        }

        const paragraph = this.paragraphs[this.currentParagraphIndex];

        this.utterance = new SpeechSynthesisUtterance(paragraph.text);
        this.utterance.voice = this.currentVoice;
        this.utterance.rate = this.rate;
        this.utterance.volume = this.volume;

        this.utterance.onstart = () => {
            this.highlightParagraph(this.currentParagraphIndex);
            this.updateProgress();
        };

        this.utterance.onend = () => {
            this.currentParagraphIndex++;
            if (this.isPlaying && this.currentParagraphIndex < this.paragraphs.length) {
                setTimeout(() => this.speakParagraph(), 300);
            } else if (this.currentParagraphIndex >= this.paragraphs.length) {
                this.stop();
            }
        };

        this.utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            if (event.error !== 'interrupted') {
                this.currentParagraphIndex++;
                if (this.isPlaying) {
                    this.speakParagraph();
                }
            }
        };

        this.synth.speak(this.utterance);
    }

    pause() {
        if (this.isPlaying && !this.isPaused) {
            this.synth.pause();
            this.isPaused = true;
            this.isPlaying = false;
        }
    }

    stop() {
        this.synth.cancel();
        this.isPlaying = false;
        this.isPaused = false;
        this.currentParagraphIndex = 0;
        this.removeHighlight();
        this.updateProgress();
    }

    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    highlightParagraph(index) {
        this.removeHighlight();

        const articleContent = document.getElementById('articleContent');
        const paragraphs = articleContent.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li');

        const validParagraphs = Array.from(paragraphs).filter(p => p.textContent.trim().length > 0);

        if (validParagraphs[index]) {
            validParagraphs[index].classList.add('highlight');
            validParagraphs[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    removeHighlight() {
        const highlighted = document.querySelectorAll('.highlight');
        highlighted.forEach(el => el.classList.remove('highlight'));
    }

    updateProgress() {
        const progress = this.paragraphs.length > 0
            ? (this.currentParagraphIndex / this.paragraphs.length) * 100
            : 0;

        if (this.onProgressUpdate) {
            this.onProgressUpdate(progress, this.currentParagraphIndex, this.paragraphs.length);
        }
    }

    getStatus() {
        if (this.isPlaying) return 'Playing';
        if (this.isPaused) return 'Paused';
        if (this.currentParagraphIndex >= this.paragraphs.length && this.paragraphs.length > 0) {
            return 'Finished';
        }
        return 'Ready';
    }
}

const ttsController = new TTSController();
