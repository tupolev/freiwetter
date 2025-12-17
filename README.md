# Wetteronline Overlay Remover

Browser extensions for Chrome and Firefox that automatically remove subscription and ad-blocker detection overlays from wetteronline.de.

## Features

- 🌤️ **Automatic Overlay Removal**: Removes subscription prompts, ad-blocker detection, and cookie consent overlays
- ⚙️ **Configurable URL Patterns**: Customize which URLs the extension should act on

## ⚠️ Important Note on Availability

Due to the nature of this project (bypassing subscription overlays and ad-blocker detection), these extensions **will not be available** on the official Chrome Web Store or Firefox Add-ons Store.

These platforms generally prohibit extensions that circumvent paywalls or access control mechanisms. Therefore, this project is distributed exclusively as open-source software that you must install manually using the instructions below.

## Installation

### Chrome Extension

#### Option 1: Load Unpacked (Recommended)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked"
4. Select the `chrome-extension` folder from this project
5. The extension is now installed! You should see the weather icon in your toolbar

#### Option 2: Install from ZIP Package

To create and use a ZIP package:

1. **Create the ZIP package**:
   ```bash
   cd chrome-extension
   # Create a zip file (requires zip utility)
   zip -r ../wetteronline-overlay-remover-chrome-v1.0.zip .
   ```
   Or manually zip the contents of the `chrome-extension` folder.

2. **Install**:
   - Unzip the file to a folder
   - Go to `chrome://extensions/`
   - Click "Load unpacked"
   - Select the unzipped folder

### Firefox Extension

#### Option 1: Install from XPI Package (Recommended)

1. **Disable signature requirement** (required for unsigned extensions):
   - Type `about:config` in the Firefox address bar and press Enter
   - Click "Accept the Risk and Continue"
   - Search for `xpinstall.signatures.required`
   - Click the toggle button to set it to `false`
   
   > **Note**: This setting only works in Firefox Developer Edition or Firefox Nightly. Regular Firefox requires signed extensions.

2. **Install the XPI file**:
   - Drag and drop `wetteronline-overlay-remover-firefox-v1.0.xpi` into Firefox
   - OR go to `about:addons` → click the gear icon ⚙️ → "Install Add-on From File..." → select the XPI file
   - Click "Add" when prompted

3. The extension is now permanently installed!

#### Option 2: Load as Temporary Extension (Development)

1. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Navigate to the `firefox-extension` folder and select the `manifest.json` file
4. The extension is now installed! You should see the weather icon in your toolbar

> **Note**: Temporary extensions are removed when you close Firefox.

#### Creating the XPI Package

To create the XPI package yourself:

```bash
# Navigate to the project directory
cd firefox-extension

# Create a ZIP file of the firefox-extension folder contents
zip -r ../wetteronline-overlay-remover-firefox-v1.0.xpi .
```

Or manually:
1. Select all files inside the `firefox-extension` folder
2. Right-click → Send to → Compressed (zipped) folder
3. Rename the `.zip` file to `.xpi`

## Usage

### Basic Usage

Once installed, the extension works automatically:

1. Navigate to https://www.wetteronline.de/wetterradar
2. Any subscription or ad-blocker overlays will be automatically removed
3. Enjoy uninterrupted access to the weather radar!

### Configuration

To customize the URL pattern:

1. Click the extension icon in your browser toolbar
2. Enter your desired URL pattern in the input field
3. Click "Save Settings"
4. The page will automatically reload with the new settings

#### URL Pattern Examples

- `*://*.wetteronline.de/*` - All pages on wetteronline.de (default)
- `https://www.wetteronline.de/wetterradar` - Only the weather radar page
- `*://www.wetteronline.de/wetterradar*` - Weather radar page with any protocol

#### Wildcards

- `*` matches any string of characters
- Use `*://` to match both `http://` and `https://`

### Reset to Default

Click the "Reset" button in the configuration popup to restore the default URL pattern.


## Troubleshooting

### Overlays are not being removed

1. Check that the extension is enabled
2. Verify the URL pattern matches the current page
3. Open the browser console and look for error messages
4. Try reloading the page
5. Some overlays may appear conditionally - try with/without an ad-blocker enabled

### Configuration not saving

1. Check that you have granted storage permissions
2. Try resetting to default settings
3. Check the browser console for error messages

### Extension not loading

1. Verify all files are present in the extension folder
2. Check that the manifest.json is valid JSON
3. Ensure all icon files exist in the icons folder
4. Check the browser console for error messages

## Privacy

This extension:
- ✅ Only runs on wetteronline.de domains (or custom patterns you configure)
- ✅ Does not collect any personal data
- ✅ Does not send any data to external servers
- ✅ Stores settings locally using browser.storage.sync
- ✅ Is completely open source

## License

This project is provided under GPL-3.0 license.


## Credits

- Weather icon: [Sun icons created by iconixar - Flaticon](https://www.flaticon.com/free-icons/sun "sun icons")
