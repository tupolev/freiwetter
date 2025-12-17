// Background service worker for Wetteronline Overlay Remover

// Set default settings on installation
chrome.runtime.onInstalled.addListener(function (details) {
    if (details.reason === 'install') {
        // Set default URL pattern
        chrome.storage.sync.set({
            urlPattern: '*://*.wetteronline.de/*'
        }, function () {
            console.log('Wetteronline Overlay Remover: Default settings initialized');
        });

        // Open welcome page or show notification
        console.log('Wetteronline Overlay Remover installed successfully');
    } else if (details.reason === 'update') {
        console.log('Wetteronline Overlay Remover updated to version', chrome.runtime.getManifest().version);
    }
});

// Listen for messages from content scripts (if needed for future features)
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.action === 'overlayRemoved') {
        console.log('Overlay removed on tab:', sender.tab.id);
    }
    return true;
});
