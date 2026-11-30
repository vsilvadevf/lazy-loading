
'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { PagePreview } from './page'
import { Preview } from './preview'
import styles from './reader.module.scss'
import { PAGE_SIZE, TOTAL, usePages } from '@/app/usePage'

export function Reader() {
  const { loaded, loadUntil } = usePages()

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [activePage, setActivePage] = useState(1)

  const scrollTarget = useRef<number | null>(null)

  useEffect(() => {
    loadUntil(visibleCount)
  }, [visibleCount, loadUntil])

  const showMore = useCallback(() => {
    setVisibleCount(c => Math.min(c + PAGE_SIZE, TOTAL))
  }, [])

  useEffect(() => {
    if (scrollTarget.current === null) return

    document
      .getElementById(`page-${scrollTarget.current}`)
      ?.scrollIntoView({ behavior: 'auto', block: 'start' })

    scrollTarget.current = null
  }, [visibleCount])

  const goToPage = (n: number) => {
    const needed = Math.min(Math.ceil(n / PAGE_SIZE) * PAGE_SIZE, TOTAL)

    if (needed <= visibleCount) {
      document
        .getElementById(`page-${n}`)
        ?.scrollIntoView({ behavior: 'auto', block: 'start' })
      return
    }

    scrollTarget.current = n
    setVisibleCount(needed)
  }

  return (
    <div className={styles.reader}>
      <Preview activePage={activePage} onSelect={goToPage} />
      <PagePreview
        loaded={loaded}
        visibleCount={visibleCount}
        onShowMore={showMore}
        onPageVisible={setActivePage}
      />
    </div>
  )
}
