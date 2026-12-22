const root = document.documentElement
const get = selector => document.querySelector(selector)
get('#mode').onclick = () => {
  root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('typography-mode', root.dataset.mode) } catch {}
}
const findButton = get('#find')
if (findButton) {
  const dialog = get('dialog')
  const input = dialog.querySelector('input')
  const results = get('#results')
  let pages
  function filter() {
    if (!pages) return
    const query = input.value.trim().toLowerCase()
    results.replaceChildren()
    for (const page of pages) {
      if (![page.title, page.body, ...(page.tags || [])].join(' ').toLowerCase().includes(query)) continue
      const link = document.createElement('a')
      link.href = page.url
      link.textContent = page.title
      results.append(link)
      if (results.childElementCount >= 30) break
    }
    if (!results.childElementCount) results.textContent = '没有找到相关文章'
  }
  findButton.onclick = async () => {
    dialog.showModal()
    input.select()
    if (pages) return
    results.textContent = '正在加载…'
    try {
      const response = await fetch(findButton.dataset.url)
      if (!response.ok) throw new Error()
      pages = await response.json()
      filter()
    } catch { results.textContent = '无法加载索引，请关闭后重试。' }
  }
  input.oninput = filter
  dialog.onclick = event => { if (event.target === dialog) dialog.close() }
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !dialog.open && !event.target.matches('input,textarea,[contenteditable]')) {
      event.preventDefault()
      findButton.click()
    }
  })
}
const progress = get('progress')
if (progress) {
  function update() {
    const distance = root.scrollHeight - innerHeight
    progress.value = distance > 0 ? scrollY / distance : 1
  }
  for (const event of ['scroll', 'resize', 'load']) addEventListener(event, update)
  update()
}
document.querySelectorAll('.highlight pre code').forEach(code => {
  const button = document.createElement('button')
  button.className = 'copy'
  button.textContent = '复制'
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.innerText)
      button.textContent = '已复制'
    } catch { button.textContent = '请手动选择复制' }
    setTimeout(() => { button.textContent = '复制' }, 1800)
  }
  code.closest('.highlight').append(button)
})
