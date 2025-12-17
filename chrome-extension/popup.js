// Popup script for Wetteronline Overlay Remover

document.addEventListener('DOMContentLoaded', function () {
    const urlPatternInput = document.getElementById('urlPattern');
    const saveBtn = document.getElementById('saveBtn');
    const resetBtn = document.getElementById('resetBtn');
    const statusDiv = document.getElementById('status');

    const defaultPattern = '*://*.wetteronline.de/*';

    // Load saved settings
    chrome.storage.sync.get(['urlPattern'], function (result) {
        urlPatternInput.value = result.urlPattern || defaultPattern;
    });

    // Save settings
    saveBtn.addEventListener('click', function () {
        const pattern = urlPatternInput.value.trim();

        if (!pattern) {
            showStatus('Please enter a URL pattern', 'error');
            return;
        }

        // Basic validation
        if (!pattern.includes('://') && !pattern.startsWith('*://')) {
            showStatus('Pattern must include protocol (e.g., *:// or https://)', 'error');
            return;
        }

        chrome.storage.sync.set({ urlPattern: pattern }, function () {
            showStatus('Settings saved! Reload the page for changes to take effect.', 'success');

            // Reload all wetteronline.de tabs
            chrome.tabs.query({ url: '*://*.wetteronline.de/*' }, function (tabs) {
                tabs.forEach(tab => {
                    chrome.tabs.reload(tab.id);
                });
            });
        });
    });

    // Reset to default
    resetBtn.addEventListener('click', function () {
        urlPatternInput.value = defaultPattern;
        chrome.storage.sync.set({ urlPattern: defaultPattern }, function () {
            showStatus('Reset to default pattern', 'success');
        });
    });

    // Show status message
    function showStatus(message, type) {
        statusDiv.textContent = message;
        statusDiv.className = 'status ' + type;
        statusDiv.style.display = 'block';

        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 4000);
    }

    // Save on Enter key
    urlPatternInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            saveBtn.click();
        }
    });
});
