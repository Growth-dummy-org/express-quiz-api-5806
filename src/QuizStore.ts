// Node/Express + TypeScript quiz API (build variant 3)

export interface Quiz {
  id: number
  name: string
  notes?: string
}

const items: Quiz[] = []
let seq = 0

export function all(): Quiz[] {
  return items
}

export function add(name: string): Quiz {
  const item: Quiz = { id: ++seq, name }
  items.push(item)
  return item
}
