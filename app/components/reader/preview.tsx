'use client'

import { artwork, TOTAL } from '@/app/usePage'
import styles from './reader.module.scss'

type Props = {
  activePage: number
  onSelect: (number: number) => void
}

const numbers = Array.from({ length: TOTAL }, (_, i) => i + 1)

export function Preview({ activePage, onSelect }: Props) {
  return (
    <div className={styles.preview}>
      <div className={styles.previewPageWrapper}>
        {numbers.map(n => (
          <button
            key={n}
            type="button"
            className={`${styles.previewPage} ${n === activePage ? styles.active : ''}`}
            onClick={() => onSelect(n)}
          >
            <div className={styles.page}>
              <img src={artwork(n)} alt={`Miniatura ${n}`} loading="lazy" />
            </div>
            <span>{n}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
