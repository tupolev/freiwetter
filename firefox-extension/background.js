// Background script for Wetteronline Overlay Remover (Firefox)

// Set default settings on installation
browser.runtime.onInstalled.addListener(function (details) {
    if (details.reason === 'install') {
        // Set default URL pattern
        browser.storage.sync.set({
            urlPattern: '*://*.wetteronline.de/*'
        }).then(function () {
            console.log('Wetteronline Overlay Remover: Default settings initialized');
        }).catch(function (error) {
            console.error('Error initializing settings:', error);
        });

        // Open welcome page or show notification
        console.log('Wetteronline Overlay Remover installed successfully');
    } else if (details.reason === 'update') {
        console.log('Wetteronline Overlay Remover updated to version', browser.runtime.getManifest().version);
    }
});

// Listen for messages from content scripts (if needed for future features)
browser.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.action === 'overlayRemoved') {
        console.log('Overlay removed on tab:', sender.tab.id);
    }
    return true;
});
