// Wetteronline Overlay Remover - Content Script (Firefox)
// Removes subscription and ad-blocker detection overlays

(function () {
    'use strict';

    // Default URL pattern
    let urlPattern = '*://*.wetteronline.de/*';

    // Load settings from storage (using browser API for Firefox)
    browser.storage.sync.get(['urlPattern']).then(function (result) {
        if (result.urlPattern) {
            urlPattern = result.urlPattern;
        }
    }).catch(function (error) {
        console.error('Error loading settings:', error);
    });

    // Check if current URL matches the pattern
    function matchesPattern(url, pattern) {
        // Convert wildcard pattern to regex
        const regexPattern = pattern
            .replace(/\./g, '\\.')
            .replace(/\*/g, '.*');
        const regex = new RegExp('^' + regexPattern + '$');
        return regex.test(url);
    }

    // Only run if URL matches pattern
    if (!matchesPattern(window.location.href, urlPattern)) {
        return;
    }

    // List of selectors for common overlay elements
    const overlaySelectors = [
        // Wetteronline.de specific overlays (priority - remove immediately)
        'body > div.message-container.global-font',
        'div.message-container.global-font',
        'div.message-container',

        // Cookie consent and privacy overlays
        'div[id*="sp_message"]',
        'div[id*="sp-consent"]',
        'div.qc-cmp2-container',
        'div.fc-consent-root',
        'div.fc-dialog-container',

        // Ad-blocker detection overlays
        'div.fc-ab-root',
        'div[id*="adblock"]',
        'div[class*="adblock"]',
        'div[id*="ad-block"]',
        'div[class*="ad-block"]',

        // Subscription and paywall overlays
        'div[id*="paywall"]',
        'div[class*="paywall"]',
        'div[id*="subscription"]',
        'div[class*="subscription"]',
        'div[class*="modal"]',
        'div[class*="overlay"]',
        'div[class*="popup"]',

        // Generic high z-index overlays
        'div[style*="z-index: 999"]',
        'div[style*="z-index: 9999"]',

        // Backdrop/dimming elements
        'div[class*="backdrop"]',
        'div[class*="dimmer"]',
        'div[class*="mask"]'
    ];

    // Priority selectors that should be removed immediately without checks
    const prioritySelectors = [
        'body > div.message-container.global-font',
        'div.message-container.global-font',
        'div.message-container',
        'body > div.fc-ab-root',
        'div.fc-ab-root'
    ];

    // Function to remove overlays
    function removeOverlays() {
        try {
            let removed = 0;

            // First, remove priority overlays immediately (no z-index check)
            prioritySelectors.forEach(selector => {
                const elements = document.querySelectorAll(selector);
                if (elements.length > 0) {
                    console.log(`[Wetteronline] Found ${elements.length} element(s) matching: ${selector}`);
                }
                elements.forEach(element => {
                    console.log('[Wetteronline] Removing priority overlay:', selector, element);
                    // Force remove with multiple methods
                    try {
                        element.parentNode?.removeChild(element);
                    } catch (e) {
                        element.remove();
                    }
                    removed++;
                });
            });

            // Then check other overlays with validation
            overlaySelectors.forEach(selector => {
                // Skip priority selectors as they're already handled
                if (prioritySelectors.includes(selector)) {
                    return;
                }

                const elements = document.querySelectorAll(selector);
                elements.forEach(element => {
                    // Check if element is likely an overlay (high z-index, fixed/absolute position)
                    const style = window.getComputedStyle(element);
                    const zIndex = parseInt(style.zIndex) || 0;
                    const position = style.position;

                    if ((zIndex > 100 || position === 'fixed' || position === 'absolute') &&
                        (style.display !== 'none' && style.visibility !== 'hidden')) {
                        console.log('Removing overlay element:', selector, element);
                        element.remove();
                        removed++;
                    }
                });
            });

            // Remove iframes that might contain overlays
            const iframes = document.querySelectorAll('iframe');
            iframes.forEach(iframe => {
                const src = iframe.src || '';
                const id = iframe.id || '';
                const className = iframe.className || '';

                // Check if iframe is likely a consent/overlay iframe
                if (src.includes('consent') || src.includes('privacy') ||
                    id.includes('sp_message') || className.includes('fc-') ||
                    id.includes('qc-cmp') || className.includes('qc-cmp')) {
                    console.log('Removing overlay iframe:', iframe);
                    iframe.remove();
                    removed++;
                }
            });

            // Re-enable scrolling on body (often disabled by overlays)
            // Check if body exists first (it might not at document_start)
            if (document.body) {
                document.body.style.overflow = '';
                document.documentElement.style.overflow = '';
            }

            if (removed > 0) {
                console.log(`[Wetteronline] Removed ${removed} overlay element(s)`);
            }

            return removed;
        } catch (error) {
            console.error('[Wetteronline] Error in removeOverlays:', error);
            return 0;
        }
    }

    // Initial removal
    console.log('[Wetteronline] Running initial overlay removal...');
    removeOverlays();

    // Run after DOM is fully loaded
    if (document.readyState === 'loading') {
        console.log('[Wetteronline] DOM still loading, will run after DOMContentLoaded');
        document.addEventListener('DOMContentLoaded', () => {
            console.log('[Wetteronline] DOMContentLoaded fired, removing overlays');
            removeOverlays();
        });
    }

    // Run after page is fully loaded (including iframes)
    window.addEventListener('load', () => {
        console.log('[Wetteronline] Page fully loaded, removing overlays');
        removeOverlays();
    });

    // Watch for dynamically added overlays using MutationObserver
    console.log('[Wetteronline] Starting MutationObserver...');
    const observer = new MutationObserver(function (mutations) {
        let foundOverlay = false;

        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === 1) { // Element node
                    // Check priority selectors first
                    prioritySelectors.forEach(selector => {
                        try {
                            if (node.matches && node.matches(selector)) {
                                console.log('[Wetteronline] MutationObserver detected priority overlay being added:', selector);
                                foundOverlay = true;
                            }
                            if (node.querySelector && node.querySelector(selector)) {
                                console.log('[Wetteronline] MutationObserver detected priority overlay in children:', selector);
                                foundOverlay = true;
                            }
                        } catch (e) {
                            // Ignore selector errors
                        }
                    });

                    // Check all overlay selectors
                    overlaySelectors.forEach(selector => {
                        try {
                            if (node.matches && node.matches(selector)) {
                                console.log('[Wetteronline] MutationObserver detected overlay being added:', selector);
                                foundOverlay = true;
                            }
                            if (node.querySelector && node.querySelector(selector)) {
                                console.log('[Wetteronline] MutationObserver detected overlay in children:', selector);
                                foundOverlay = true;
                            }
                        } catch (e) {
                            // Ignore selector errors
                        }
                    });
                }
            });
        });

        if (foundOverlay) {
            console.log('[Wetteronline] Overlay detected, removing immediately...');
            removeOverlays();
        }
    });

    // Start observing with aggressive settings
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true, // Watch for attribute changes too
        attributeFilter: ['class', 'style'] // Watch for class/style changes that might show overlays
    });
    console.log('[Wetteronline] MutationObserver started');

    // Continuous checking - run every 500ms for the first minute
    // (Runs silently in background, MutationObserver handles most cases)
    let checkCount = 0;
    const intervalId = setInterval(() => {
        removeOverlays();
        checkCount++;
        if (checkCount >= 120) { // 120 * 500ms = 60 seconds
            clearInterval(intervalId);
        }
    }, 500);

    // Also run checks when user interacts with the page
    ['click', 'scroll', 'mousemove'].forEach(eventType => {
        let lastCheck = 0;
        document.addEventListener(eventType, () => {
            const now = Date.now();
            // Throttle to once per second per event type
            if (now - lastCheck > 1000) {
                removeOverlays();
                lastCheck = now;
            }
        }, { passive: true });
    });

    console.log('[Wetteronline] All monitoring systems active!');
})();
