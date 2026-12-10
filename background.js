chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "next-video") return;

  const tabs = await chrome.tabs.query({ url: "https://www.youtube.com/shorts/*" });
  if (!tabs.length) return console.log("No Shorts tabs found");

  // Prioritize tab in PiP mode, otherwise audible tab, then the first tab
  let target = null;
  for (const tab of tabs) {
    if (tab.discarded) continue;
    try {
      const [r] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => !!document.pictureInPictureElement
      });
      if (r?.result) { target = tab; break; }
    } catch (e) { console.warn(tab.id, e.message); }
  }
  target ??= tabs.find(t => t.audible) ?? tabs[0];

  try {
    const [r] = await chrome.scripting.executeScript({
      target: { tabId: target.id },
      func: () => {
        // 1) 'Next video' button on the right side of the screen
        const btn = document.querySelector("#navigation-button-down button");
        if (btn && !btn.disabled) { btn.click(); return "DOWN_BUTTON_CLICKED"; }

        // 2) Fallback: ArrowDown key event
        const opts = { key: "ArrowDown", code: "ArrowDown", keyCode: 40, which: 40, bubbles: true };
        (document.activeElement || document.body).dispatchEvent(new KeyboardEvent("keydown", opts));
        return "ARROWDOWN_DISPATCHED";
      }
    });
    console.log("Result:", r?.result);
  } catch (e) {
    console.error("Execution failed:", e.message);
  }
});

async function renderBadge() {
  const { autoNext } = await chrome.storage.local.get({ autoNext: false });
  await chrome.action.setBadgeText({ text: autoNext ? "ON" : "" });
  await chrome.action.setTitle({ title: `Auto-next: ${autoNext ? "on" : "off"}` });
}

chrome.action.onClicked.addListener(async () => {
  const { autoNext } = await chrome.storage.local.get({ autoNext: false });
  await chrome.storage.local.set({ autoNext: !autoNext });
  await renderBadge();
});

chrome.runtime.onStartup.addListener(renderBadge);
chrome.runtime.onInstalled.addListener(renderBadge);
