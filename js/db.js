class ArticleDB {
    constructor() {
        this.dbName = 'DisinfectantDB';
        this.version = 1;
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                if (!db.objectStoreNames.contains('articles')) {
                    const objectStore = db.createObjectStore('articles', { keyPath: 'id', autoIncrement: true });
                    objectStore.createIndex('url', 'url', { unique: true });
                    objectStore.createIndex('dateAdded', 'dateAdded', { unique: false });
                    objectStore.createIndex('archived', 'archived', { unique: false });
                    objectStore.createIndex('read', 'read', { unique: false });
                }
            };
        });
    }

    async addArticle(article) {
        const transaction = this.db.transaction(['articles'], 'readwrite');
        const objectStore = transaction.objectStore('articles');

        const articleData = {
            url: article.url,
            title: article.title || 'Untitled',
            content: article.content || '',
            excerpt: article.excerpt || '',
            author: article.author || '',
            domain: article.domain || new URL(article.url).hostname,
            dateAdded: new Date().toISOString(),
            datePublished: article.datePublished || null,
            tags: article.tags || [],
            archived: false,
            read: false,
            readingTime: article.readingTime || 0
        };

        return new Promise((resolve, reject) => {
            const request = objectStore.add(articleData);
            request.onsuccess = () => {
                articleData.id = request.result;
                resolve(articleData);
            };
            request.onerror = () => reject(request.error);
        });
    }

    async getArticle(id) {
        const transaction = this.db.transaction(['articles'], 'readonly');
        const objectStore = transaction.objectStore('articles');

        return new Promise((resolve, reject) => {
            const request = objectStore.get(id);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async getAllArticles(filter = 'all') {
        const transaction = this.db.transaction(['articles'], 'readonly');
        const objectStore = transaction.objectStore('articles');

        return new Promise((resolve, reject) => {
            const request = objectStore.openCursor(null, 'prev');
            const articles = [];

            request.onsuccess = (event) => {
                const cursor = event.target.result;
                if (cursor) {
                    const article = cursor.value;

                    if (filter === 'all' ||
                        (filter === 'unread' && !article.read && !article.archived) ||
                        (filter === 'archived' && article.archived)) {
                        articles.push(article);
                    }

                    cursor.continue();
                } else {
                    resolve(articles);
                }
            };

            request.onerror = () => reject(request.error);
        });
    }

    async updateArticle(id, updates) {
        const transaction = this.db.transaction(['articles'], 'readwrite');
        const objectStore = transaction.objectStore('articles');

        return new Promise(async (resolve, reject) => {
            const getRequest = objectStore.get(id);

            getRequest.onsuccess = () => {
                const article = getRequest.result;
                if (!article) {
                    reject(new Error('Article not found'));
                    return;
                }

                const updatedArticle = { ...article, ...updates };
                const updateRequest = objectStore.put(updatedArticle);

                updateRequest.onsuccess = () => resolve(updatedArticle);
                updateRequest.onerror = () => reject(updateRequest.error);
            };

            getRequest.onerror = () => reject(getRequest.error);
        });
    }

    async deleteArticle(id) {
        const transaction = this.db.transaction(['articles'], 'readwrite');
        const objectStore = transaction.objectStore('articles');

        return new Promise((resolve, reject) => {
            const request = objectStore.delete(id);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    async searchArticles(query) {
        const articles = await this.getAllArticles();
        const lowerQuery = query.toLowerCase();

        return articles.filter(article =>
            article.title.toLowerCase().includes(lowerQuery) ||
            article.excerpt.toLowerCase().includes(lowerQuery) ||
            article.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
            article.domain.toLowerCase().includes(lowerQuery)
        );
    }

    async checkDuplicate(url) {
        const transaction = this.db.transaction(['articles'], 'readonly');
        const objectStore = transaction.objectStore('articles');
        const index = objectStore.index('url');

        return new Promise((resolve, reject) => {
            const request = index.get(url);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

const articleDB = new ArticleDB();
