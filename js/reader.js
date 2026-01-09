let currentArticle = null;
let articleId = null;

document.addEventListener('DOMContentLoaded', async () => {
    await articleDB.init();
    await ttsController.init();

    const urlParams = new URLSearchParams(window.location.search);
    articleId = parseInt(urlParams.get('id'));

    if (!articleId) {
        window.location.href = '/';
        return;
    }

    await loadArticle();
    initReaderControls();
    initTTSControls();
});

async function loadArticle() {
    try {
        currentArticle = await articleDB.getArticle(articleId);

        if (!currentArticle) {
            alert('Article not found');
            window.location.href = '/';
            return;
        }

        renderArticle(currentArticle);

        await articleDB.updateArticle(articleId, { read: true });
    } catch (error) {
        console.error('Error loading article:', error);
        alert('Failed to load article');
        window.location.href = '/';
    }
}

function renderArticle(article) {
    const articleContent = document.getElementById('articleContent');

    const dateAdded = new Date(article.dateAdded);
    const formattedDate = dateAdded.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    const metaHtml = `
        <div class="article-meta-reader">
            <span>${article.domain}</span>
            ${article.author ? `<span>By ${escapeHtml(article.author)}</span>` : ''}
            <span>${formattedDate}</span>
            ${article.readingTime ? `<span>${article.readingTime} min read</span>` : ''}
        </div>
    `;

    const tagsHtml = article.tags.length > 0
        ? `<div class="article-tags" style="margin-bottom: 1.5rem;">
            ${article.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
           </div>`
        : '';

    articleContent.innerHTML = `
        <h1>${escapeHtml(article.title)}</h1>
        ${metaHtml}
        ${tagsHtml}
        <div class="article-body">
            ${article.content}
        </div>
    `;

    ttsController.loadText(article.content);
}

function initReaderControls() {
    const btnBack = document.getElementById('btnBack');
    const btnArchive = document.getElementById('btnArchive');
    const btnDelete = document.getElementById('btnDelete');

    btnBack.addEventListener('click', () => {
        ttsController.stop();
        window.location.href = '/';
    });

    btnArchive.addEventListener('click', async () => {
        if (confirm('Archive this article?')) {
            try {
                await articleDB.updateArticle(articleId, {
                    archived: !currentArticle.archived
                });
                currentArticle.archived = !currentArticle.archived;
                showNotification(currentArticle.archived ? 'Article archived' : 'Article unarchived');
            } catch (error) {
                console.error('Error archiving article:', error);
                alert('Failed to archive article');
            }
        }
    });

    btnDelete.addEventListener('click', async () => {
        if (confirm('Delete this article? This action cannot be undone.')) {
            try {
                ttsController.stop();
                await articleDB.deleteArticle(articleId);
                showNotification('Article deleted');
                setTimeout(() => {
                    window.location.href = '/';
                }, 1000);
            } catch (error) {
                console.error('Error deleting article:', error);
                alert('Failed to delete article');
            }
        }
    });
}

function initTTSControls() {
    const btnPlayPause = document.getElementById('btnPlayPause');
    const btnStop = document.getElementById('btnStop');
    const volumeControl = document.getElementById('volumeControl');
    const speedControl = document.getElementById('speedControl');
    const voiceControl = document.getElementById('voiceControl');
    const ttsStatus = document.getElementById('ttsStatus');
    const ttsProgress = document.getElementById('ttsProgress');
    const playIcon = btnPlayPause.querySelector('.play-icon');
    const pauseIcon = btnPlayPause.querySelector('.pause-icon');

    populateVoiceList();

    btnPlayPause.addEventListener('click', () => {
        ttsController.toggle();
        updatePlayPauseButton();
    });

    btnStop.addEventListener('click', () => {
        ttsController.stop();
        updatePlayPauseButton();
    });

    volumeControl.addEventListener('input', (e) => {
        ttsController.setVolume(e.target.value);
    });

    speedControl.addEventListener('change', (e) => {
        ttsController.setRate(e.target.value);
        if (ttsController.isPlaying) {
            ttsController.synth.cancel();
            setTimeout(() => ttsController.speakParagraph(), 100);
        }
    });

    voiceControl.addEventListener('change', (e) => {
        ttsController.setVoice(e.target.value);
        if (ttsController.isPlaying) {
            ttsController.synth.cancel();
            setTimeout(() => ttsController.speakParagraph(), 100);
        }
    });

    ttsController.onProgressUpdate = (progress, current, total) => {
        ttsProgress.style.width = `${progress}%`;
        ttsStatus.textContent = `${ttsController.getStatus()} - ${current} / ${total}`;
    };

    setInterval(() => {
        if (ttsController.isPlaying || ttsController.isPaused) {
            updatePlayPauseButton();
        }
    }, 500);

    function updatePlayPauseButton() {
        if (ttsController.isPlaying) {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        } else {
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        }
        ttsStatus.textContent = ttsController.getStatus();
    }

    function populateVoiceList() {
        const voices = ttsController.getVoices();
        voiceControl.innerHTML = '';

        voices.forEach(voice => {
            const option = document.createElement('option');
            option.value = voice.voiceURI;
            option.textContent = `${voice.name} (${voice.lang})`;

            if (ttsController.currentVoice && voice.voiceURI === ttsController.currentVoice.voiceURI) {
                option.selected = true;
            }

            voiceControl.appendChild(option);
        });

        if (voices.length === 0) {
            const option = document.createElement('option');
            option.textContent = 'No voices available';
            voiceControl.appendChild(option);
        }
    }

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = populateVoiceList;
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        ttsController.toggle();
        const btnPlayPause = document.getElementById('btnPlayPause');
        const playIcon = btnPlayPause.querySelector('.play-icon');
        const pauseIcon = btnPlayPause.querySelector('.pause-icon');

        if (ttsController.isPlaying) {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        } else {
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        }
    }
});
