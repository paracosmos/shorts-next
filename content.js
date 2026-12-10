let enabled = false;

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

const lastTime = new WeakMap();

function onFinish() {
  if (enabled && location.pathname.startsWith("/shorts/")) goNext();
}

document.addEventListener("timeupdate", (e) => lastTime.set(e.target, e.target.currentTime), true);

// YouTube toggles video.loop: without it the video fires "ended", with it the video seeks back to 0.
document.addEventListener("ended", onFinish, true);
document.addEventListener("seeking", (e) => {
  const v = e.target;
  if (v.currentTime < 0.5 && (lastTime.get(v) ?? 0) >= v.duration - 1) onFinish();
}, true);
