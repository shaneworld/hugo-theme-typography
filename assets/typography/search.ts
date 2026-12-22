interface SearchEntry {
  title: string
  url: string
  text: string
  metadata: string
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
    metadata: [
      'date' in value && typeof value.date === 'string' ? value.date : '',
      Array.isArray(tags) ? tags.join(' · ') : keywords
    ].filter(Boolean).join('　·　'),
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
  const dialog = document.querySelector<HTMLDialogElement>('.search-panel')
  const input = dialog?.querySelector('input')
  const results = dialog?.querySelector<HTMLElement>('#results')
  const status = dialog?.querySelector('#search-status')
  if (!button || !url || !dialog || !input || !results || !status) return
  dialog.querySelector('.close-search')?.addEventListener('click', () => dialog.close())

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
      const title = document.createElement('strong')
      title.textContent = page.title
      const metadata = document.createElement('small')
      metadata.textContent = page.metadata
      link.append(title, metadata)
      links.append(link)
      if (links.childElementCount >= 30) break
    }
    const count = links.childElementCount
    status.textContent = count ? (query ? '匹配文章 · ' + count : '最近文章')
      : '没有找到相关文章，试试其他关键词'
    results.replaceChildren(links)
    results.scrollTop = 0
  }

  button.addEventListener('click', async () => {
    dialog.showModal()
    input.select()
    if (pages || loading) return
    loading = true
    status.textContent = '正在加载…'
    try {
      pages = await loadIndex(url)
      filter()
    } catch {
      status.textContent = '无法加载索引，请关闭后重试。'
    } finally {
      loading = false
    }
  })
  input.addEventListener('input', filter)
  input.addEventListener('keydown', event => {
    if (event.isComposing) return
    if (event.key === 'Escape') {
      event.preventDefault()
      dialog.close()
      return
    }
    const first = results.querySelector('a')
    if (event.key === 'Enter') first?.click()
    if (event.key === 'ArrowDown' && first) {
      event.preventDefault()
      first.focus()
    }
  })
  results.addEventListener('keydown', event => {
    if (!(event.target instanceof HTMLAnchorElement)) return
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    const next = event.key === 'ArrowUp' ? event.target.previousElementSibling : event.target.nextElementSibling
    if (next instanceof HTMLAnchorElement) next.focus()
    else if (event.key === 'ArrowUp') input.focus()
  })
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
