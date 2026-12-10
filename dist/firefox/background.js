const api = globalThis.browser ?? globalThis.chrome;

const DEFAULT_SETTINGS = {
  glassEffect: true,
  vazirFont: false,
  shortcut: {
    key: "KeyR",
    display: "Alt + R",
    altKey: true,
    ctrlKey: false,
    shiftKey: false,
    metaKey: false
  }
};

api.runtime.onInstalled.addListener(async () => {
  const existing = await api.storage.sync.get(["glassEffect", "vazirFont", "shortcut", "animation"]);
  const toSet = {};
  if (typeof existing.glassEffect !== "boolean") {
    toSet.glassEffect = DEFAULT_SETTINGS.glassEffect;
  }
  if (typeof existing.vazirFont !== "boolean") {
    toSet.vazirFont = DEFAULT_SETTINGS.vazirFont;
  }
  if (!existing.shortcut) {
    toSet.shortcut = DEFAULT_SETTINGS.shortcut;
  }
  if (Object.keys(toSet).length > 0) {
    await api.storage.sync.set(toSet);
  }
  if ("animation" in existing) {
    await api.storage.sync.remove("animation");
  }
});

// Clear stale badge when a tab starts navigating or reloading
api.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status === "loading") {
    updateBadge(tabId, false);
  }
});

// Update extension badge when content script reports state change for its tab
api.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || !message.type) return;

  if (message.type === "IRAN_RTL_STATE_CHANGED" && sender.tab && sender.tab.id) {
    updateBadge(sender.tab.id, message.enabled);
    sendResponse({ ok: true });
    return true;
  }

  if (message.type === "IRAN_RTL_UPDATE_BADGE" && message.tabId) {
    updateBadge(message.tabId, message.enabled);
    sendResponse({ ok: true });
    return true;
  }
});

function updateBadge(tabId, enabled) {
  if (enabled) {
    api.action.setBadgeText({ tabId, text: "RTL" });
    api.action.setBadgeBackgroundColor({ tabId, color: "#0D9488" });
    if (api.action.setBadgeTextColor) {
      api.action.setBadgeTextColor({ tabId, color: "#FFFFFF" });
    }
  } else {
    api.action.setBadgeText({ tabId, text: "" });
  }
}
