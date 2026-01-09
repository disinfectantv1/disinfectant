let currentFilter = 'all';
let articles = [];

document.addEventListener('DOMContentLoaded', async () => {
    await articleDB.init();
    await loadArticles();
    initEventListeners();
});

function initEventListeners() {
    const btnAdd = document.getElementById('btnAdd');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const btnCancelAdd = document.getElementById('btnCancelAdd');
    const addModal = document.getElementById('addModal');
    const addArticleForm = document.getElementById('addArticleForm');
    const searchInput = document.getElementById('searchInput');
    const tabs = document.querySelectorAll('.tab');

    btnAdd.addEventListener('click', () => {
        addModal.classList.add('active');
        document.getElementById('articleUrl').focus();
    });

    btnCloseModal.addEventListener('click', () => {
        addModal.classList.remove('active');
        addArticleForm.reset();
    });

    btnCancelAdd.addEventListener('click', () => {
        addModal.classList.remove('active');
        addArticleForm.reset();
    });

    addModal.addEventListener('click', (e) => {
        if (e.target === addModal) {
            addModal.classList.remove('active');
            addArticleForm.reset();
        }
    });

    addArticleForm.addEventListener('submit', handleAddArticle);

    searchInput.addEventListener('input', handleSearch);

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            loadArticles();
        });
    });
}

async function handleAddArticle(e) {
    e.preventDefault();

    const urlInput = document.getElementById('articleUrl');
    const tagsInput = document.getElementById('articleTags');
    const saveBtn = document.getElementById('btnSaveArticle');
    const btnText = saveBtn.querySelector('.btn-text');
    const btnLoading = saveBtn.querySelector('.btn-loading');

    const url = urlInput.value.trim();
    const tags = tagsInput.value.split(',').map(t => t.trim()).filter(t => t);

    if (!url) return;

    try {
        const duplicate = await articleDB.checkDuplicate(url);
        if (duplicate) {
            alert('This article has already been saved!');
            return;
        }

        saveBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';

        const article = await extractArticle(url);
        article.tags = tags;

        await articleDB.addArticle(article);

        document.getElementById('addModal').classList.remove('active');
        e.target.reset();
        await loadArticles();

        showNotification('Article saved successfully!');
    } catch (error) {
        console.error('Error saving article:', error);
        alert('Failed to save article. Please try again.');
    } finally {
        saveBtn.disabled = false;
        btnText.style.display = 'block';
        btnLoading.style.display = 'none';
    }
}

async function extractArticle(url) {
    try {
        const corsProxy = 'https://api.allorigins.win/raw?url=';
        const response = await fetch(corsProxy + encodeURIComponent(url));

        if (!response.ok) {
            throw new Error('Failed to fetch article');
        }

        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        const article = parseArticle(doc, url);
        return article;
    } catch (error) {
        console.error('Extraction error:', error);
        return {
            url,
            title: new URL(url).hostname,
            content: '',
            excerpt: 'Failed to extract article content. You can still save and read it later.',
            domain: new URL(url).hostname
        };
    }
}

function parseArticle(doc, url) {
    const title = doc.querySelector('h1')?.textContent ||
                  doc.querySelector('title')?.textContent ||
                  'Untitled Article';

    const author = doc.querySelector('[rel="author"]')?.textContent ||
                   doc.querySelector('[itemprop="author"]')?.textContent ||
                   doc.querySelector('.author')?.textContent ||
                   '';

    const articleElement = doc.querySelector('article') ||
                           doc.querySelector('[role="main"]') ||
                           doc.querySelector('main') ||
                           doc.body;

    const clone = articleElement.cloneNode(true);

    const removeSelectors = ['script', 'style', 'nav', 'header', 'footer', 'aside', '.ad', '.advertisement', '.social-share'];
    removeSelectors.forEach(selector => {
        clone.querySelectorAll(selector).forEach(el => el.remove());
    });

    const paragraphs = Array.from(clone.querySelectorAll('p'))
        .map(p => p.textContent.trim())
        .filter(text => text.length > 50);

    const content = clone.innerHTML;
    const excerpt = paragraphs.slice(0, 2).join(' ').substring(0, 200) + '...';
    const readingTime = Math.ceil(paragraphs.join(' ').split(/\s+/).length / 200);

    return {
        url,
        title: title.trim(),
        content,
        excerpt,
        author: author.trim(),
        domain: new URL(url).hostname,
        readingTime
    };
}

async function loadArticles() {
    try {
        articles = await articleDB.getAllArticles(currentFilter);
        renderArticles(articles);
    } catch (error) {
        console.error('Error loading articles:', error);
    }
}

function renderArticles(articlesToRender) {
    const container = document.getElementById('articlesContainer');
    const emptyState = document.getElementById('emptyState');

    if (articlesToRender.length === 0) {
        emptyState.style.display = 'block';
        container.querySelectorAll('.article-card').forEach(card => card.remove());
        return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = '';

    articlesToRender.forEach(article => {
        const card = createArticleCard(article);
        container.appendChild(card);
    });
}

function createArticleCard(article) {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.onclick = () => openArticle(article.id);

    const dateAdded = new Date(article.dateAdded);
    const formattedDate = dateAdded.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const tagsHtml = article.tags.length > 0
        ? `<div class="article-tags">
            ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
           </div>`
        : '';

    card.innerHTML = `
        <div class="article-header">
            <h2 class="article-title">${escapeHtml(article.title)}</h2>
        </div>
        ${article.excerpt ? `<p class="article-excerpt">${escapeHtml(article.excerpt)}</p>` : ''}
        <div class="article-meta">
            <span class="article-domain">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                ${escapeHtml(article.domain)}
            </span>
            <span class="article-date">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                ${formattedDate}
            </span>
            ${article.readingTime ? `<span>${article.readingTime} min read</span>` : ''}
        </div>
        ${tagsHtml}
    `;

    return card;
}

function openArticle(id) {
    window.location.href = `/reader.html?id=${id}`;
}

async function handleSearch(e) {
    const query = e.target.value.trim();

    if (query === '') {
        await loadArticles();
        return;
    }

    try {
        const results = await articleDB.searchArticles(query);
        const filteredResults = results.filter(article => {
            if (currentFilter === 'all') return true;
            if (currentFilter === 'unread') return !article.read && !article.archived;
            if (currentFilter === 'archived') return article.archived;
            return true;
        });
        renderArticles(filteredResults);
    } catch (error) {
        console.error('Search error:', error);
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

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
