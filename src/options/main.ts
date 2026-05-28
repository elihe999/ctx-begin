import './style.css'

const STORAGE_KEY = 'sampleSetting'

const sample_setting_input = document.getElementById('sample-setting') as HTMLInputElement
const save_btn = document.getElementById('save-btn') as HTMLButtonElement
const save_status_el = document.getElementById('save-status') as HTMLParagraphElement

async function load_settings(): Promise<void> {
  const result = await chrome.storage.sync.get(STORAGE_KEY)
  sample_setting_input.value = (result[STORAGE_KEY] as string) ?? ''
}

save_btn.addEventListener('click', async () => {
  await chrome.storage.sync.set({ [STORAGE_KEY]: sample_setting_input.value })
  save_status_el.textContent = 'Saved!'
  setTimeout(() => {
    save_status_el.textContent = ''
  }, 2000)
})

load_settings()
