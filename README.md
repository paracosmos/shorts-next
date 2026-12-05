# shorts-next

Chrome extension to skip to the next YouTube Shorts video via keyboard shortcut (`next-video`), prioritizing PiP or audible tabs.

## How It Works
- Finds open `https://www.youtube.com/shorts/*` tabs.
- Targets the tab currently in **Picture-in-Picture (PiP)** mode first, then an **audible** tab, or falls back to the first matching tab.
- Clicks the `#navigation-button-down button` control, falling back to dispatching an `ArrowDown` key event.

## Setup
1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select this repository folder.
3. Configure the `next-video` shortcut in `chrome://extensions/shortcuts`.
