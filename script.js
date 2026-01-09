// Platform data ordered by popularity (based on global market share and usage)
const platforms = [
    {
        name: 'Apple (iOS/macOS)',
        id: 'apple',
        popularity: 1,
        badge: 'Most Popular',
        fontFamily: '-apple-system, "Apple Color Emoji"',
        note: 'Used on iPhone, iPad, Mac, and Apple Watch'
    },
    {
        name: 'Google (Android)',
        id: 'google',
        popularity: 2,
        badge: '2nd Most Popular',
        fontFamily: 'Roboto, "Noto Color Emoji"',
        note: 'Used on Android devices and Chrome OS'
    },
    {
        name: 'Microsoft (Windows)',
        id: 'microsoft',
        popularity: 3,
        badge: '3rd Most Popular',
        fontFamily: '"Segoe UI Emoji"',
        note: 'Used on Windows 10/11 and Microsoft Teams'
    },
    {
        name: 'Samsung',
        id: 'samsung',
        popularity: 4,
        badge: 'Popular',
        fontFamily: '"Samsung Color Emoji"',
        note: 'Custom emoji on Samsung Galaxy devices'
    },
    {
        name: 'WhatsApp',
        id: 'whatsapp',
        popularity: 5,
        badge: 'Popular',
        fontFamily: 'system-ui',
        note: 'Custom emoji design used in WhatsApp messenger'
    },
    {
        name: 'Twitter (Twemoji)',
        id: 'twitter',
        popularity: 6,
        badge: 'Popular',
        fontFamily: 'system-ui',
        note: 'Open source emoji used on Twitter/X and other platforms'
    },
    {
        name: 'Facebook',
        id: 'facebook',
        popularity: 7,
        badge: 'Popular',
        fontFamily: 'system-ui',
        note: 'Custom emoji used on Facebook and Messenger'
    },
    {
        name: 'Mozilla (Firefox)',
        id: 'mozilla',
        popularity: 8,
        fontFamily: '"Twemoji Mozilla"',
        note: 'Uses Twemoji in Firefox browser'
    },
    {
        name: 'JoyPixels',
        id: 'joypixels',
        popularity: 9,
        fontFamily: 'system-ui',
        note: 'Commercial emoji set used by various platforms'
    },
    {
        name: 'OpenMoji',
        id: 'openmoji',
        popularity: 10,
        fontFamily: 'system-ui',
        note: 'Open source emoji project'
    }
];

// Get DOM elements
const emojiInput = document.getElementById('emojiInput');
const translateBtn = document.getElementById('translateBtn');
const clearBtn = document.getElementById('clearBtn');
const resultsSection = document.getElementById('results');
const platformList = document.getElementById('platformList');

// Event listeners
translateBtn.addEventListener('click', translateEmoji);
clearBtn.addEventListener('click', clearInput);
emojiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        translateEmoji();
    }
});

// Auto-translate as user types (with debouncing)
let debounceTimer;
emojiInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        if (emojiInput.value.trim()) {
            translateEmoji();
        }
    }, 500);
});

function translateEmoji() {
    const inputValue = emojiInput.value.trim();

    if (!inputValue) {
        alert('Please enter at least one emoji!');
        return;
    }

    // Clear previous results
    platformList.innerHTML = '';

    // Show results section
    resultsSection.style.display = 'block';

    // Generate platform displays
    platforms.forEach(platform => {
        const platformItem = createPlatformItem(platform, inputValue);
        platformList.appendChild(platformItem);
    });

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function createPlatformItem(platform, emoji) {
    const item = document.createElement('div');
    item.className = 'platform-item';

    const header = document.createElement('div');
    header.className = 'platform-header';

    const name = document.createElement('div');
    name.className = 'platform-name';
    name.textContent = `${platform.popularity}. ${platform.name}`;

    header.appendChild(name);

    if (platform.badge) {
        const badge = document.createElement('span');
        badge.className = 'platform-badge';
        badge.textContent = platform.badge;
        header.appendChild(badge);
    }

    const display = document.createElement('div');
    display.className = 'emoji-display';
    display.style.fontFamily = platform.fontFamily;
    display.textContent = emoji;

    const note = document.createElement('div');
    note.className = 'platform-note';
    note.textContent = platform.note;

    item.appendChild(header);
    item.appendChild(display);
    item.appendChild(note);

    return item;
}

function clearInput() {
    emojiInput.value = '';
    resultsSection.style.display = 'none';
    platformList.innerHTML = '';
    emojiInput.focus();
}

// Focus input on load
window.addEventListener('load', () => {
    emojiInput.focus();
});

// Add some sample emoji suggestions
const sampleEmojis = ['😊', '❤️', '🎉', '🔥', '✨', '👍', '🚀', '🌟', '💯', '🎨'];
let sampleIndex = 0;

emojiInput.addEventListener('focus', function() {
    if (!this.value) {
        // Cycle through sample emoji in placeholder
        setInterval(() => {
            const samples = sampleEmojis.slice(sampleIndex, sampleIndex + 3).join('');
            this.placeholder = `Type or paste emoji here... ${samples}`;
            sampleIndex = (sampleIndex + 1) % sampleEmojis.length;
        }, 2000);
    }
});
