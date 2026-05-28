import './style.css'

const ping_btn = document.getElementById('ping-btn') as HTMLButtonElement
const status_el = document.getElementById('status') as HTMLParagraphElement
const tab_title_el = document.getElementById('tab-title') as HTMLParagraphElement
const tab_url_el = document.getElementById('tab-url') as HTMLParagraphElement

async function load_active_tab(): Promise<void> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

  tab_title_el.textContent = tab?.title ?? 'Unknown tab'
  tab_url_el.textContent = tab?.url ?? ''
}

ping_btn.addEventListener('click', async () => {
  status_el.textContent = 'Sending...'

  try {
    const response = await chrome.runtime.sendMessage({ type: 'PING' })
    status_el.textContent = `Response: ${response.type} @ ${response.timestamp}`
  } catch (error) {
    status_el.textContent = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
  }
})

load_active_tab()
