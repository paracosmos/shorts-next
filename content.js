let enabled = false;
let firedFor = null;

chrome.storage.local.get({ autoNext: false }, (v) => { enabled = v.autoNext; });
chrome.storage.onChanged.addListener((changes) => {
  if (changes.autoNext) enabled = changes.autoNext.newValue;
});

function goNext() {
  const btn = document.querySelector("#navigation-button-down button");
  if (btn && !btn.disabled) return btn.click();
  const opts = { key: "ArrowDown", code: "ArrowDown", keyCode: 40, which: 40, bubbles: true };
  (document.activeElement || document.body).dispatchEvent(new KeyboardEvent("keydown", opts));
}

// Shorts videos loop, so "ended" never fires; advance just before the loop point instead.
document.addEventListener("timeupdate", (e) => {
  const video = e.target;
  if (!enabled || video.paused || !location.pathname.startsWith("/shorts/")) return;
  if (!video.duration || video.currentTime < video.duration - 0.4) return;
  if (firedFor === location.pathname) return;
  firedFor = location.pathname;
  goNext();
}, true);
