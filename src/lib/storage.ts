// src/lib/storage.ts

/* =====================================================
   STORAGE KEYS
===================================================== */
const FAVORITES_KEY = 'favorites'
const READING_LIST_KEY = 'reading_list'
const VIEW_COUNT_KEY = 'view_count'

/* Custom event to notify React */
export const READING_LIST_EVENT = 'reading-list-updated'

/* =====================================================
   HELPERS
===================================================== */
function getArray(key: string): number[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(data) ? data.map(Number) : []
  } catch {
    return []
  }
}

function setArray(key: string, value: number[]) {
  localStorage.setItem(key, JSON.stringify(value))
  window.dispatchEvent(new Event(READING_LIST_EVENT))
}

/* =====================================================
   FAVORITES
===================================================== */
export function isFavorite(id: number): boolean {
  return getArray(FAVORITES_KEY).includes(id)
}

export function toggleFavorite(id: number): boolean {
  const list = getArray(FAVORITES_KEY)

  const updated = list.includes(id)
    ? list.filter(i => i !== id)
    : [...list, id]

  setArray(FAVORITES_KEY, updated)
  return updated.includes(id)
}

export function getFavorites(): number[] {
  return getArray(FAVORITES_KEY)
}

/* =====================================================
   READING LIST (SAVE FOR LATER)
===================================================== */
export function isInReadingList(id: number): boolean {
  return getArray(READING_LIST_KEY).includes(id)
}

export function toggleReadingList(id: number): boolean {
  const list = getArray(READING_LIST_KEY)

  const updated = list.includes(id)
    ? list.filter(i => i !== id)
    : [...list, id]

  setArray(READING_LIST_KEY, updated)
  return updated.includes(id)
}

export function getReadingList(): number[] {
  return getArray(READING_LIST_KEY)
}

export function removeFromReadingList(id: number) {
  const updated = getArray(READING_LIST_KEY).filter(i => i !== id)
  setArray(READING_LIST_KEY, updated)
}

/* =====================================================
   BLOG VIEW COUNT
===================================================== */
export function getViewCount(id: number): number {
  try {
    const views = JSON.parse(localStorage.getItem(VIEW_COUNT_KEY) || '{}')
    return Number(views[id]) || 0
  } catch {
    return 0
  }
}

export function incrementViewCount(id: number) {
  try {
    const views = JSON.parse(localStorage.getItem(VIEW_COUNT_KEY) || '{}')
    views[id] = (Number(views[id]) || 0) + 1
    localStorage.setItem(VIEW_COUNT_KEY, JSON.stringify(views))
  } catch {
    /* silent fail */
  }
}

/* =====================================================
   EXPORT BLOG AS MARKDOWN
===================================================== */
export function exportToMarkdown(blog: {
  title: string
  description?: string
  content: string
}) {
  const markdown = `# ${blog.title}

${blog.description ?? ''}

${blog.content}
`

  const blob = new Blob([markdown], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')
  a.href = url
  a.download = `${blog.title.replace(/\s+/g, '_')}.md`
  a.click()

  URL.revokeObjectURL(url)
}
