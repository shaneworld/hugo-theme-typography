interface SearchEntry {
  title: string
  url: string
  text: string
}

function parseEntry(value: unknown): SearchEntry {
  if (!value || typeof value !== 'object' || !('title' in value) ||
      !('url' in value) || !('body' in value) ||
      typeof value.title !== 'string' || typeof value.url !== 'string' ||
      typeof value.body !== 'string') {
    throw new Error('Invalid search entry')
  }
  const tags = 'tags' in value ? value.tags : null
  const keywords = Array.isArray(tags) ? tags.join(' ') : tags ?? ''
  return {
    title: value.title,
    url: value.url,
    text: [value.title, value.body, keywords].join(' ').toLowerCase()
  }
}

async function loadIndex(url: string): Promise<SearchEntry[]> {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Search index unavailable')
  const data: unknown = await response.json()
  if (!Array.isArray(data)) throw new Error('Invalid search index')
  return data.map(parseEntry)
}

export function initSearch(): void {
  const button = document.querySelector<HTMLButtonElement>('#find')
  const url = button?.dataset.url
  const dialog = document.querySelector('dialog')
  const input = dialog?.querySelector('input')
  const results = dialog?.querySelector('#results')
  if (!button || !url || !dialog || !input || !results) return

  let pages: SearchEntry[] | undefined
  let loading = false
  const filter = () => {
    if (!pages) return
    const query = input.value.trim().toLowerCase()
    const links = document.createDocumentFragment()
    for (const page of pages) {
      if (!page.text.includes(query)) continue
      const link = document.createElement('a')
      link.href = page.url
      link.textContent = page.title
      links.append(link)
      if (links.childElementCount >= 30) break
    }
    results.replaceChildren(links.childElementCount ? links : '没有找到相关文章')
  }

  button.addEventListener('click', async () => {
    dialog.showModal()
    input.select()
    if (pages || loading) return
    loading = true
    results.textContent = '正在加载…'
    try {
      pages = await loadIndex(url)
      filter()
    } catch {
      results.textContent = '无法加载索引，请关闭后重试。'
    } finally {
      loading = false
    }
  })
  input.addEventListener('input', filter)
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || dialog.open || event.isComposing ||
        event.ctrlKey || event.metaKey || event.altKey) return
    if (event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.matches('input, textarea, select'))) return
    event.preventDefault()
    button.click()
  })
}
