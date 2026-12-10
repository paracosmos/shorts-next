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

document.addEventListener("ended", () => {
  if (enabled && location.pathname.startsWith("/shorts/")) goNext();
}, true);
