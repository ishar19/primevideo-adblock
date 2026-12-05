// Prime Video stitches ads into the stream (server-side), so network blocking can't remove them.
// Instead: while the player shows its ad countdown, mute and play at 16x; restore afterwards.
// ponytail: class-substring selectors; Amazon renames player classes now and then, update AD_SEL when ads stop being skipped.
const AD_SEL = '[class*="ad-timer"], [class*="adtimeindicator"], [class*="AdTimer"]';
const SKIP_SEL = '[class*="skipelement"], [class*="adSkipButton"], button[aria-label*="Skip" i]';

let saved = null; // { video, muted, rate } while an ad is playing

function visible(el) { return el && el.offsetParent !== null && el.textContent.trim() !== ''; }

function mainVideo() {
  // The player keeps a couple of <video> tags around; the one actually playing is the right one.
  return [...document.querySelectorAll('video')].find(v => !v.paused && v.readyState > 2)
      || document.querySelector('video');
}

setInterval(() => {
  const inAd = [...document.querySelectorAll(AD_SEL)].some(visible);
  // Only during ads: the same skip element is used for "Skip Recap"/"Skip Intro", which we must leave alone.
  if (inAd) document.querySelectorAll(SKIP_SEL).forEach(b => visible(b) && b.click());
  const video = mainVideo();
  if (!video) return;

  if (inAd) {
    if (!saved) saved = { video, muted: video.muted, rate: video.playbackRate };
    video.muted = true;
    video.playbackRate = 16;
  } else if (saved) {
    saved.video.muted = saved.muted;
    saved.video.playbackRate = saved.rate;
    saved = null;
  }
}, 300);
