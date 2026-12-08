# Teams Presentation Pop-Out

A tiny, zero-dependency Chrome Manifest V3 extension that rescues shared presentations from the cramped, claustrophobic confines of the Microsoft Teams web client—because multi-monitor support is apparently cutting-edge rocket science for a trillion-dollar software company.

## Why This Exists

If you use the Microsoft Teams desktop app on Windows or macOS, there is a convenient little **Pop out** button that lets you put a shared screen on one monitor and participant faces on another. 

If you use Teams on the web (for example, on Linux, where Microsoft's idea of "native desktop support" was wrapping the website in an Electron shell, deprecating it, and leaving you with a browser tab), that button mysteriously vanishes. Trying to duplicate the tab triggers Teams' aggressive *"You joined from another device!"* panic mode, and cloning the DOM node gives you a blank rectangle.

This extension uses Chrome's **Document Picture-in-Picture API** to physically kidnap the live WebRTC `<video>` stream out of Teams' nested Shadow DOM maze and drop it into a standalone, resizable, always-on-top window—without Teams ever noticing.

## Features

* **One-Click Escape:** Pops the active screen share into a dedicated, floating OS window.
* **Shadow DOM Spelunking:** Automatically traverses Teams' labyrinth of Web Components (`shadowRoot`) so you don't have to manually inspect elements like a caveman.
* **Smart Stream Picking:** Sorts active `<video>` elements by resolution (`videoWidth × videoHeight`), ensuring you get the 1080p shared slide deck rather than Dave's 360p webcam feed of his ceiling fan.
* **Clean Toggle & Auto-Return:** Click the toolbar icon again (or just close the PiP window) to snap the video stream right back into the main Teams tab with its original styling intact.
* **Custom "POP!" Toolbar Icon:** Features a comic-book burst icon so you can pretend clicking it is slightly more exciting than the quarterly synergy alignment meeting you're currently attending.

## Installation & Setup

1. Open Google Chrome and navigate to `chrome://extensions`.
2. Toggle **Developer mode** ON in the top-right corner.
3. Click **Load unpacked** and select this directory (`~/teams-pip-ext`).
4. Click the **Extensions puzzle piece (`🧩`)** in your Chrome toolbar and **Pin** **Teams Presentation Pop-Out** so the burst icon is always within reach.

*(Optional)* Go to `chrome://extensions/shortcuts` and bind **Activate the extension** to a keyboard shortcut like `Alt + P` for maximum keyboard-driven efficiency.

## Usage

1. Join a Microsoft Teams meeting in Chrome and wait for someone to share their screen.
2. Click the **Teams Presentation Pop-Out** icon on your toolbar.
3. Drag and resize the popped-out presentation window onto whichever monitor you please.
4. When the presentation ends—or when you've had enough—close the floating window or click the toolbar icon again to put everything back where Teams left it.

## Known Limitations (Blame Microsoft, Not Me)

* **PowerPoint Live:** If a presenter uses *PowerPoint Live* instead of standard screen sharing, Teams renders the slides inside a cross-origin `<iframe>` rather than a `<video>` tag. Moving an `<iframe>` across documents in Chromium forces it to reload, so this extension targets `<video>` screen shares only.
* **Webcams Only:** If nobody is sharing their screen and you click the button anyway, it will dutifully pop out whichever participant has the highest-resolution camera feed. Use this power responsibly.
