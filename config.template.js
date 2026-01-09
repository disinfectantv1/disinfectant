/**
 * Configuration Template
 *
 * Copy this file to create your own config:
 * 1. Copy this file (don't edit this template directly)
 * 2. Create a new file called 'config.js' (this will be gitignored)
 * 3. Fill in your actual values
 * 4. Load this in index.html before app.js
 *
 * Alternative: Edit app.js directly and replace the CONFIG values there
 */

const CONFIG = {
    /**
     * Google OAuth Client ID
     *
     * Get this from: https://console.cloud.google.com/
     * Navigate to: APIs & Services > Credentials
     * Create OAuth 2.0 Client ID (Web application type)
     *
     * Format: 'xxxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com'
     */
    CLIENT_ID: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',

    /**
     * Google Spreadsheet ID
     *
     * This is the ID from your Google Sheet URL:
     * https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID/edit
     *
     * Make sure:
     * - The sheet is accessible to you
     * - You have edit permissions
     * - The sheet has the correct headers (Timestamp, Date, Time, Habit, User Email, User Name)
     */
    SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID',

    /**
     * Sheet Tab Name
     *
     * The name of the sheet tab where data will be logged
     * Default: 'HabitLog'
     *
     * Make sure this matches the tab name in your Google Sheet
     */
    SHEET_NAME: 'HabitLog',

    /**
     * API Scopes
     *
     * Required permissions for the app to function
     * Don't change unless you know what you're doing
     */
    SCOPES: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.profile'
};

// Export for use in app.js
// (Only if using this as a separate config file)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
