import { initSearch } from './search'

function initProgress(progress: HTMLProgressElement): void {
  const update = () => {
    const distance = document.documentElement.scrollHeight - innerHeight
    progress.value = distance > 0 ? scrollY / distance : 1
  }
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  window.addEventListener('load', update)
  // Expanding the table of contents or a note changes the reading distance.
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(document.body)
  update()
}

function initCopy(listing: HTMLElement): void {
  const code = listing.querySelector('code')
  const button = listing.querySelector<HTMLButtonElement>('.copy')
  const status = button?.querySelector('span')
  if (!code || !button || !status) return

  button.hidden = false
  let reset: number | undefined
  button.addEventListener('click', async () => {
    window.clearTimeout(reset)
    try {
      const copy = code.cloneNode(true)
      if (!(copy instanceof HTMLElement)) return
      copy.querySelectorAll('.ln, .lnt').forEach(number => number.remove())
      await navigator.clipboard.writeText(copy.textContent ?? '')
      button.classList.add('done')
      status.textContent = '已复制'
    } catch {
      button.classList.remove('done')
      status.textContent = '请手动复制'
    }
    reset = window.setTimeout(() => {
      button.classList.remove('done')
      status.textContent = '复制'
    }, 1800)
  })
}

initSearch()
const progress = document.querySelector('progress')
if (progress) initProgress(progress)
document.querySelectorAll<HTMLElement>('.listing').forEach(initCopy)
