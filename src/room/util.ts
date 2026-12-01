/** Small deterministic random generator so the room looks the same on every visit. */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export const BOOK_COLORS = ['#c8553d', '#2d6a8a', '#e0a458', '#5b8e7d', '#8c5e9e', '#f2d0a4', '#33415c', '#d97b66', '#4f772d']
