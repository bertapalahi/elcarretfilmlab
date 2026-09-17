import { useEffect, useState } from 'react'

const PAGE_ORDER = ['home', 'serveis', 'lab', 'contacte']
const TOTAL_FRAMES = 12
const STORAGE_KEY = 'filmstrip.visited'

export default function useFilmStrip(currentPage) {
  const [visited, setVisited] = useState(() => new Set(currentPage ? [currentPage] : []))

  // hydrate from localStorage on mount (client only)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const arr = JSON.parse(raw)
        setVisited(new Set(arr))
      }
    } catch (e) {
      // ignore
    }
  }, [])

  // when page changes, mark visited and persist
  useEffect(() => {
    if (!currentPage) return
    setVisited(prev => {
      const next = new Set(prev)
      next.add(currentPage)
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])) } catch (e) {}
      return next
    })
  }, [currentPage])

  const frames = Array.from({ length: TOTAL_FRAMES }).map((_, i) => {
    const pageIndex = Math.floor(i / 3)
    const page = PAGE_ORDER[pageIndex] || null
    if (page === currentPage) return 'current'
    if (visited.has(page)) return 'exposed'
    return 'default'
  })

  return { frames, visited }
}
