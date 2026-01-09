// Configuration - REPLACE THESE WITH YOUR OWN VALUES
const CONFIG = {
    // Get this from Google Cloud Console
    CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',

    // Your Google Sheets ID (from the URL of your sheet)
    SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID',

    // The name of the sheet tab where data will be logged
    SHEET_NAME: 'HabitLog',

    // API scopes needed
    SCOPES: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.profile'
};

// Global variables
let tokenClient;
let gapiInited = false;
let gisInited = false;
let accessToken = null;
let userInfo = null;

// IndexedDB for offline storage
let db;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    console.log('Initializing Habit Tracker PWA...');

    // Register service worker
    if ('serviceWorker' in navigator) {
        try {
            const registration = await navigator.serviceWorker.register('/service-worker.js');
            console.log('Service Worker registered:', registration);

            // Listen for service worker messages
            navigator.serviceWorker.addEventListener('message', (event) => {
                if (event.data && event.data.type === 'SYNC_REQUEST') {
                    syncOfflineData();
                }
            });
        } catch (error) {
            console.error('Service Worker registration failed:', error);
        }
    }

    // Initialize IndexedDB for offline storage
    initIndexedDB();

    // Monitor online/offline status
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load Google APIs
    loadGoogleAPIs();

    // Setup UI event listeners
    setupEventListeners();

    // Check if user was previously logged in
    checkStoredAuth();
}

// Initialize IndexedDB
function initIndexedDB() {
    const request = indexedDB.open('HabitTrackerDB', 1);

    request.onerror = () => {
        console.error('IndexedDB error:', request.error);
    };

    request.onsuccess = () => {
        db = request.result;
        console.log('IndexedDB initialized');
    };

    request.onupgradeneeded = (event) => {
        db = event.target.result;

        // Create object store for offline logs
        if (!db.objectStoreNames.contains('pendingLogs')) {
            const objectStore = db.objectStore = db.createObjectStore('pendingLogs', {
                keyPath: 'id',
                autoIncrement: true
            });
            objectStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Create object store for daily counts
        if (!db.objectStoreNames.contains('dailyCounts')) {
            db.createObjectStore('dailyCounts', { keyPath: 'habitDate' });
        }
    };
}

// Load Google APIs
function loadGoogleAPIs() {
    // Load GAPI (Google API)
    gapi.load('client', initializeGapiClient);

    // Initialize Google Identity Services
    google.accounts.id.initialize({
        client_id: CONFIG.CLIENT_ID,
        callback: handleCredentialResponse,
        auto_select: false,
    });

    // Initialize token client for OAuth
    tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: CONFIG.CLIENT_ID,
        scope: CONFIG.SCOPES,
        callback: (response) => {
            if (response.error !== undefined) {
                throw (response);
            }
            accessToken = response.access_token;
            localStorage.setItem('access_token', accessToken);
            console.log('Access token obtained');
        },
    });

    gisInited = true;
    maybeEnableUI();
}

// Initialize GAPI client
async function initializeGapiClient() {
    try {
        await gapi.client.init({
            apiKey: '', // Not needed for OAuth flow
            discoveryDocs: ['https://sheets.googleapis.com/$discovery/rest?version=v4'],
        });
        gapiInited = true;
        console.log('GAPI client initialized');
        maybeEnableUI();
    } catch (error) {
        console.error('Error initializing GAPI client:', error);
    }
}

// Enable UI once APIs are loaded
function maybeEnableUI() {
    if (gapiInited && gisInited) {
        renderSignInButton();
    }
}

// Render Google Sign-In button
function renderSignInButton() {
    google.accounts.id.renderButton(
        document.getElementById('googleSignInButton'),
        {
            theme: 'outline',
            size: 'large',
            width: 250,
            text: 'signin_with'
        }
    );
}

// Handle credential response from Google Sign-In
async function handleCredentialResponse(response) {
    // Decode JWT to get user info
    const userInfoEncoded = response.credential.split('.')[1];
    userInfo = JSON.parse(atob(userInfoEncoded));

    console.log('User signed in:', userInfo.name);

    // Store user info
    localStorage.setItem('user_info', JSON.stringify(userInfo));

    // Request access token for Sheets API
    tokenClient.requestAccessToken({ prompt: '' });

    // Wait a bit for token to be set
    setTimeout(() => {
        if (accessToken) {
            gapi.client.setToken({ access_token: accessToken });
            showApp();
            loadDailyCounts();
        }
    }, 500);
}

// Check for stored authentication
function checkStoredAuth() {
    const storedUserInfo = localStorage.getItem('user_info');
    const storedToken = localStorage.getItem('access_token');

    if (storedUserInfo && storedToken) {
        userInfo = JSON.parse(storedUserInfo);
        accessToken = storedToken;
        gapi.client.setToken({ access_token: accessToken });

        // Verify token is still valid
        fetch('https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=' + accessToken)
            .then(response => response.json())
            .then(data => {
                if (data.error) {
                    // Token expired, show login
                    localStorage.removeItem('access_token');
                    localStorage.removeItem('user_info');
                } else {
                    showApp();
                    loadDailyCounts();
                }
            })
            .catch(() => {
                // Error checking token, show login
                localStorage.removeItem('access_token');
                localStorage.removeItem('user_info');
            });
    }
}

// Show the main app interface
function showApp() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('appSection').classList.remove('hidden');

    // Display user info
    document.getElementById('userName').textContent = userInfo.name;
    document.getElementById('userPhoto').src = userInfo.picture;
}

// Setup event listeners
function setupEventListeners() {
    // Sign out button
    document.getElementById('signOutBtn').addEventListener('click', signOut);

    // Habit buttons
    const habitButtons = document.querySelectorAll('.habit-btn');
    habitButtons.forEach(button => {
        button.addEventListener('click', () => handleHabitClick(button));
    });
}

// Handle habit button click
async function handleHabitClick(button) {
    const habitName = button.dataset.habit;
    const timestamp = new Date().toISOString();

    // Visual feedback
    button.classList.add('clicked');
    setTimeout(() => button.classList.remove('clicked'), 400);

    // Create log entry
    const logEntry = {
        habit: habitName,
        timestamp: timestamp,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        userId: userInfo.email,
        userName: userInfo.name
    };

    // Update daily count
    updateDailyCount(habitName);

    // Try to log to Google Sheets
    if (navigator.onLine && accessToken) {
        try {
            await logToGoogleSheets(logEntry);
            showStatusMessage('Logged: ' + habitName, 'success');
            updateLastSync();
        } catch (error) {
            console.error('Error logging to Sheets:', error);
            await saveToIndexedDB(logEntry);
            showStatusMessage('Saved offline: ' + habitName, 'info');
        }
    } else {
        // Save offline
        await saveToIndexedDB(logEntry);
        showStatusMessage('Saved offline: ' + habitName, 'info');
    }
}

// Log data to Google Sheets
async function logToGoogleSheets(logEntry) {
    try {
        // Prepare the data row
        const values = [[
            logEntry.timestamp,
            logEntry.date,
            logEntry.time,
            logEntry.habit,
            logEntry.userId,
            logEntry.userName
        ]];

        const request = {
            spreadsheetId: CONFIG.SPREADSHEET_ID,
            range: `${CONFIG.SHEET_NAME}!A:F`,
            valueInputOption: 'USER_ENTERED',
            insertDataOption: 'INSERT_ROWS',
            resource: { values }
        };

        const response = await gapi.client.sheets.spreadsheets.values.append(request);
        console.log('Logged to Google Sheets:', response);
        return response;
    } catch (error) {
        console.error('Error writing to Sheets:', error);
        throw error;
    }
}

// Save log entry to IndexedDB for offline use
function saveToIndexedDB(logEntry) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['pendingLogs'], 'readwrite');
        const objectStore = transaction.objectStore('pendingLogs');
        const request = objectStore.add(logEntry);

        request.onsuccess = () => {
            console.log('Saved to IndexedDB:', logEntry);
            resolve();
        };

        request.onerror = () => {
            console.error('Error saving to IndexedDB:', request.error);
            reject(request.error);
        };
    });
}

// Sync offline data when back online
async function syncOfflineData() {
    if (!navigator.onLine || !accessToken) {
        return;
    }

    const transaction = db.transaction(['pendingLogs'], 'readwrite');
    const objectStore = transaction.objectStore('pendingLogs');
    const request = objectStore.getAll();

    request.onsuccess = async () => {
        const pendingLogs = request.result;

        if (pendingLogs.length === 0) {
            return;
        }

        console.log(`Syncing ${pendingLogs.length} offline logs...`);
        showStatusMessage(`Syncing ${pendingLogs.length} entries...`, 'info');

        let synced = 0;
        for (const log of pendingLogs) {
            try {
                await logToGoogleSheets(log);

                // Remove from IndexedDB after successful sync
                const deleteTransaction = db.transaction(['pendingLogs'], 'readwrite');
                const deleteStore = deleteTransaction.objectStore('pendingLogs');
                deleteStore.delete(log.id);

                synced++;
            } catch (error) {
                console.error('Error syncing log:', error);
            }
        }

        if (synced > 0) {
            showStatusMessage(`Synced ${synced} entries`, 'success');
            updateLastSync();
        }
    };
}

// Update daily count for a habit
function updateDailyCount(habitName) {
    const today = new Date().toLocaleDateString();
    const habitDate = `${habitName}-${today}`;

    const transaction = db.transaction(['dailyCounts'], 'readwrite');
    const objectStore = transaction.objectStore('dailyCounts');
    const request = objectStore.get(habitDate);

    request.onsuccess = () => {
        const data = request.result || { habitDate, habit: habitName, date: today, count: 0 };
        data.count += 1;

        const updateRequest = objectStore.put(data);
        updateRequest.onsuccess = () => {
            // Update UI
            const button = document.querySelector(`[data-habit="${habitName}"]`);
            if (button) {
                const countElement = button.querySelector('.habit-count');
                countElement.textContent = `${data.count} today`;
            }
        };
    };
}

// Load daily counts from IndexedDB
function loadDailyCounts() {
    const today = new Date().toLocaleDateString();
    const transaction = db.transaction(['dailyCounts'], 'readonly');
    const objectStore = transaction.objectStore('dailyCounts');
    const request = objectStore.getAll();

    request.onsuccess = () => {
        const counts = request.result;

        // Reset all counts first
        document.querySelectorAll('.habit-count').forEach(el => {
            el.textContent = '0 today';
        });

        // Update counts for today
        counts.forEach(data => {
            if (data.date === today) {
                const button = document.querySelector(`[data-habit="${data.habit}"]`);
                if (button) {
                    const countElement = button.querySelector('.habit-count');
                    countElement.textContent = `${data.count} today`;
                }
            }
        });
    };
}

// Show status message
function showStatusMessage(message, type = 'info') {
    const statusElement = document.getElementById('statusMessage');
    statusElement.textContent = message;
    statusElement.className = `status-message ${type}`;
    statusElement.classList.remove('hidden');

    // Auto-hide after 3 seconds
    setTimeout(() => {
        statusElement.classList.add('hidden');
    }, 3000);
}

// Update last sync timestamp
function updateLastSync() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById('lastSync').textContent = `Last synced: ${timeString}`;
}

// Handle online status
function handleOnline() {
    console.log('Back online');
    document.getElementById('offlineIndicator').classList.add('hidden');
    syncOfflineData();
}

// Handle offline status
function handleOffline() {
    console.log('Gone offline');
    document.getElementById('offlineIndicator').classList.remove('hidden');
}

// Sign out
function signOut() {
    // Revoke token
    if (accessToken) {
        google.accounts.oauth2.revoke(accessToken, () => {
            console.log('Token revoked');
        });
    }

    // Clear stored data
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_info');
    accessToken = null;
    userInfo = null;

    // Reset UI
    document.getElementById('appSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');

    // Sign out from Google
    google.accounts.id.disableAutoSelect();
}

// Check and request notification permission (optional feature)
async function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
    }
    return Notification.permission === 'granted';
}

// Install prompt for PWA
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;

    // Show install button/prompt if desired
    console.log('PWA install prompt ready');
});

window.addEventListener('appinstalled', () => {
    console.log('PWA installed successfully');
    deferredPrompt = null;
});
