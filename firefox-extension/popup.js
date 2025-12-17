// Popup script for Wetteronline Overlay Remover (Firefox)

document.addEventListener('DOMContentLoaded', function () {
    const urlPatternInput = document.getElementById('urlPattern');
    const saveBtn = document.getElementById('saveBtn');
    const resetBtn = document.getElementById('resetBtn');
    const statusDiv = document.getElementById('status');

    const defaultPattern = '*://*.wetteronline.de/*';

    // Load saved settings (using browser API for Firefox)
    browser.storage.sync.get(['urlPattern']).then(function (result) {
        urlPatternInput.value = result.urlPattern || defaultPattern;
    }).catch(function (error) {
        console.error('Error loading settings:', error);
        urlPatternInput.value = defaultPattern;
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

        browser.storage.sync.set({ urlPattern: pattern }).then(function () {
            showStatus('Settings saved! Reload the page for changes to take effect.', 'success');

            // Reload all wetteronline.de tabs
            browser.tabs.query({ url: '*://*.wetteronline.de/*' }).then(function (tabs) {
                tabs.forEach(tab => {
                    browser.tabs.reload(tab.id);
                });
            });
        }).catch(function (error) {
            showStatus('Error saving settings: ' + error.message, 'error');
        });
    });

    // Reset to default
    resetBtn.addEventListener('click', function () {
        urlPatternInput.value = defaultPattern;
        browser.storage.sync.set({ urlPattern: defaultPattern }).then(function () {
            showStatus('Reset to default pattern', 'success');
        }).catch(function (error) {
            showStatus('Error resetting: ' + error.message, 'error');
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
