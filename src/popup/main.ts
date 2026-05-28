import './style.css'

const open_sidepanel_btn = document.getElementById('open-sidepanel-btn') as HTMLButtonElement
const ping_btn = document.getElementById('ping-btn') as HTMLButtonElement
const status_el = document.getElementById('status') as HTMLParagraphElement

open_sidepanel_btn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

  if (!tab?.id) {
    status_el.textContent = 'Error: No active tab'
    return
  }

  await chrome.sidePanel.open({ tabId: tab.id })
  window.close()
})

ping_btn.addEventListener('click', async () => {
  status_el.textContent = 'Sending...'

  try {
    const response = await chrome.runtime.sendMessage({ type: 'PING' })
    status_el.textContent = `Response: ${response.type} @ ${response.timestamp}`
  } catch (error) {
    status_el.textContent = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
  }
})
