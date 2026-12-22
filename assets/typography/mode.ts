// Run before the stylesheet so the first paint uses the saved preference.
type Mode = 'system' | 'light' | 'dark'

const key = 'typography-mode'
const root = document.documentElement
const dark = matchMedia('(prefers-color-scheme: dark)')
const labels: Record<Mode, string> = { system: '跟随系统', dark: '深色', light: '浅色' }
const icons: Record<Mode, string> = {
  system: 'M3 4h18v13H3zM12 17v4m-5 0h10',
  light: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  dark: 'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z'
}

function readMode(): Mode {
  try {
    const saved = localStorage.getItem(key)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Storage may be disabled. Keep the preference for this page only.
  }
  return 'system'
}

let selected = readMode()

function nextMode(): Mode {
  const system = dark.matches ? 'dark' : 'light'
  if (selected === 'system') return dark.matches ? 'light' : 'dark'
  return selected === system ? 'system' : system
}

function applyMode(): void {
  root.dataset.preference = selected
  root.dataset.mode = selected === 'system' ? (dark.matches ? 'dark' : 'light') : selected
  const button = document.getElementById('mode')
  if (!button) return
  button.querySelector('path')?.setAttribute('d', icons[selected])
  button.title = '当前' + labels[selected] + ' · 切换至' + labels[nextMode()]
  button.setAttribute('aria-label', button.title)
}

applyMode()
dark.addEventListener('change', applyMode)
document.addEventListener('DOMContentLoaded', () => {
  applyMode()
  document.getElementById('mode')?.addEventListener('click', () => {
    selected = nextMode()
    applyMode()
    try {
      localStorage.setItem(key, selected)
    } catch {
      // The current page still reflects the chosen mode.
    }
  })
})
