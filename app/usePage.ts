import { useCallback, useRef, useState } from 'react'

export type PageData = {
  number: number
  name: string
  imageUrl: string
}

const API = 'https://pokeapi.co/api/v2/pokemon'
export const TOTAL = 30
export const PAGE_SIZE = 5

export const artwork = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

const batchOf = (pageNumber: number) => Math.floor((pageNumber - 1) / PAGE_SIZE)

export function usePages() {
  const [loaded, setLoaded] = useState<Record<number, PageData>>({})
  const requested = useRef<Set<number>>(new Set())

  const loadBatch = useCallback(async (batch: number) => {
    if (requested.current.has(batch)) return
    requested.current.add(batch)

    const offset = batch * PAGE_SIZE
    const limit = Math.min(PAGE_SIZE, TOTAL - offset)
    if (limit <= 0) return

    try {
      const res = await fetch(`${API}?offset=${offset}&limit=${limit}`)
      if (!res.ok) throw new Error('Falha ao carregar lote')
      const data: { results: { name: string }[] } = await res.json()

      setLoaded(prev => {
        const next = { ...prev }
        data.results.forEach((item, i) => {
          const number = offset + i + 1
          next[number] = { number, name: item.name, imageUrl: artwork(number) }
        })
        return next
      })
    } catch (err) {
      console.error(err)
      requested.current.delete(batch)
    }
  }, [])

  const loadUntil = useCallback(
    (count: number) => {
      const last = batchOf(count)
      loadBatch(last)
      for (let b = 0; b < last; b++) loadBatch(b)
    },
    [loadBatch]
  )

  return { loaded, loadUntil }
}
