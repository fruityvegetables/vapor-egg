// Seconds of active exploration. Each new clue appears sooner than the last.
export const revealTimes = [8, 14, 19, 23.5, 27.5, 31, 34, 37, 39.5, 41.5, 43, 44.5]

export function nextHint(found: number[], revealed: number[], count: number) {
  for (let i = 0; i < count; i++) {
    if (!found.includes(i) && !revealed.includes(i)) return i
  }
  return -1
}

export function readProgress(repos: string[], data: string | null): number[] {
  const saved: unknown = JSON.parse(data ?? '[]')
  if (!Array.isArray(saved)) return []
  return repos.flatMap((repo, index) => saved.includes(repo) ? [index] : [])
}
