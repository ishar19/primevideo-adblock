# Prime Video Ad Skipper

Chrome extension that mutes Prime Video ads and plays them at 16x speed, then puts your volume and speed back when the ad ends. It also clicks "Skip" when Prime Video shows one.

Prime Video builds ads into the video stream itself, so network ad blockers can't remove them. This extension watches for the player's ad countdown instead.

## Install
1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and pick this folder.

If ads start playing normally again, Amazon has probably renamed the player's classes. Update `AD_SEL` in `content.js`.
