const SIDE_PANEL_PATH = 'src/sidepanel/index.html'

console.log('[Murphy Data Openness] Background service worker loaded')

chrome.runtime.onInstalled.addListener(() => {
  console.log('[Murphy Data Openness] Extension installed')

  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: false })
    .catch((error) => console.error('[Murphy Data Openness] setPanelBehavior failed', error))
})

chrome.tabs.onUpdated.addListener((tab_id, change_info, tab) => {
  if (change_info.status !== 'complete' || !tab.url) {
    return
  }

  if (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
    return
  }

  chrome.sidePanel
    .setOptions({
      tabId: tab_id,
      path: SIDE_PANEL_PATH,
      enabled: true,
    })
    .catch((error) => console.error('[Murphy Data Openness] setOptions failed', error))
})

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'PING') {
    sendResponse({ type: 'PONG', timestamp: Date.now() })
    return true
  }

  return false
})
