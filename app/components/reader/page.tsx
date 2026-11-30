'use client'

import { useEffect, useRef } from 'react'
import styles from './reader.module.scss'
import { PageData, TOTAL } from '@/app/usePage'

type Props = {
  loaded: Record<number, PageData>
  visibleCount: number
  onShowMore: () => void
  onPageVisible: (number: number) => void
}

export function PagePreview({
  loaded,
  visibleCount,
  onShowMore,
  onPageVisible,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  const hasMore = visibleCount < TOTAL
  const numbers = Array.from({ length: visibleCount }, (_, i) => i + 1)

  useEffect(() => {
    const sentinel = sentinelRef.current
    const root = containerRef.current
    if (!sentinel || !root || !hasMore) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onShowMore()
      },
      { root, rootMargin: '200px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMore, visibleCount, onShowMore])

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            onPageVisible(Number(entry.target.getAttribute('data-page')))
          }
        })
      },
      { root, threshold: 0.5 }
    )

    root.querySelectorAll('[data-page]').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [visibleCount, onPageVisible])

  return (
    <div className={styles.pages} ref={containerRef}>
      {numbers.map(n => {
        const page = loaded[n]
        return (
          <div key={n} id={`page-${n}`} data-page={n} className={styles.page}>
            {page ? (
              <img src={page.imageUrl} alt={page.name} />
            ) : (
              <span className={styles.placeholder}>Carregando…</span>
            )}
          </div>
        )
      })}

      {hasMore && <div ref={sentinelRef} className={styles.sentinel} />}
    </div>
  )
}
