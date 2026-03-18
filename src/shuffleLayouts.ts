export type CardId =
  | 'topbar'
  | 'sidebar'
  | 'pageHeader'
  | 'kpiA'
  | 'kpiB'
  | 'kpiC'
  | 'main'
  | 'side'
  | 'table'

export type CardPlacement = {
  col: number
  colSpan: number
  row: number
  rowSpan: number
}

export type LayoutVariant = Record<CardId, CardPlacement>

export const CARD_IDS: CardId[] = [
  'topbar',
  'sidebar',
  'pageHeader',
  'kpiA',
  'kpiB',
  'kpiC',
  'main',
  'side',
  'table',
]

// 12-column, 6-row grid. Variants are “product UI skeleton” layouts.
export const LAYOUT_VARIANTS: LayoutVariant[] = [
  {
    // Compact toolbar: short topbar + right actions, slim left nav
    topbar: { col: 1, colSpan: 8, row: 1, rowSpan: 1 },
    kpiA: { col: 9, colSpan: 2, row: 1, rowSpan: 1 },
    kpiB: { col: 11, colSpan: 2, row: 1, rowSpan: 1 },
    kpiC: { col: 9, colSpan: 4, row: 2, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 6, row: 2, rowSpan: 1 },
    main: { col: 3, colSpan: 7, row: 3, rowSpan: 3 },
    side: { col: 10, colSpan: 3, row: 3, rowSpan: 3 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Right nav: sidebar on the right, wide main
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 11, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 1, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 1, colSpan: 3, row: 3, rowSpan: 1 },
    kpiB: { col: 4, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 7, colSpan: 4, row: 3, rowSpan: 1 },
    main: { col: 1, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 8, colSpan: 3, row: 4, rowSpan: 2 },
    table: { col: 1, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Two-up: big split panes, minimal chrome
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 1, row: 2, rowSpan: 5 },
    pageHeader: { col: 2, colSpan: 11, row: 2, rowSpan: 1 },
    kpiA: { col: 2, colSpan: 5, row: 3, rowSpan: 1 },
    kpiB: { col: 7, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 10, colSpan: 3, row: 3, rowSpan: 1 },
    main: { col: 2, colSpan: 6, row: 4, rowSpan: 2 },
    side: { col: 8, colSpan: 5, row: 4, rowSpan: 2 },
    table: { col: 2, colSpan: 11, row: 6, rowSpan: 1 },
  },
  {
    // Dashboard: topbar + sidebar + KPIs + main chart + side insights + table
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 3, row: 2, rowSpan: 5 },
    pageHeader: { col: 4, colSpan: 9, row: 2, rowSpan: 1 },
    kpiA: { col: 4, colSpan: 3, row: 3, rowSpan: 1 },
    kpiB: { col: 7, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 10, colSpan: 3, row: 3, rowSpan: 1 },
    main: { col: 4, colSpan: 6, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 4, rowSpan: 2 },
    table: { col: 4, colSpan: 9, row: 6, rowSpan: 1 },
  },
  {
    // Settings: topbar + sidebar + header + filter chips + form + side + footer table
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 4, row: 2, rowSpan: 5 },
    pageHeader: { col: 5, colSpan: 8, row: 2, rowSpan: 1 },
    kpiA: { col: 5, colSpan: 4, row: 3, rowSpan: 1 },
    kpiB: { col: 9, colSpan: 2, row: 3, rowSpan: 1 },
    kpiC: { col: 11, colSpan: 2, row: 3, rowSpan: 1 },
    main: { col: 5, colSpan: 5, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 4, rowSpan: 2 },
    table: { col: 5, colSpan: 8, row: 6, rowSpan: 1 },
  },
  {
    // Analytics: header + KPI row + chart + breakdown + table
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 3, colSpan: 3, row: 3, rowSpan: 1 },
    kpiB: { col: 6, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 9, colSpan: 4, row: 3, rowSpan: 1 },
    main: { col: 3, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 4, rowSpan: 2 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Board: header + filter chips + board area + detail panel + bottom strip
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 3, colSpan: 4, row: 3, rowSpan: 1 },
    kpiB: { col: 7, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 10, colSpan: 3, row: 3, rowSpan: 1 },
    main: { col: 3, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 4, rowSpan: 2 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Detail view: sidebar + header + summary chips + content + inspector + related list
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 3, row: 2, rowSpan: 5 },
    pageHeader: { col: 4, colSpan: 9, row: 2, rowSpan: 1 },
    kpiA: { col: 4, colSpan: 3, row: 3, rowSpan: 1 },
    kpiB: { col: 7, colSpan: 2, row: 3, rowSpan: 1 },
    kpiC: { col: 9, colSpan: 4, row: 3, rowSpan: 1 },
    main: { col: 4, colSpan: 6, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 4, rowSpan: 2 },
    table: { col: 4, colSpan: 9, row: 6, rowSpan: 1 },
  },
  {
    // Commerce / Orders: topbar + wide filters + table + right summary
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 3, colSpan: 5, row: 3, rowSpan: 1 },
    kpiB: { col: 8, colSpan: 5, row: 3, rowSpan: 1 },
    kpiC: { col: 10, colSpan: 3, row: 4, rowSpan: 1 },
    main: { col: 3, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 5, rowSpan: 1 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Chat / Support: sidebar + header + chat thread + right profile + bottom input
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 3, row: 2, rowSpan: 5 },
    pageHeader: { col: 4, colSpan: 3, row: 2, rowSpan: 1 },
    kpiA: { col: 7, colSpan: 2, row: 2, rowSpan: 1 },
    kpiB: { col: 9, colSpan: 2, row: 2, rowSpan: 1 },
    kpiC: { col: 11, colSpan: 2, row: 2, rowSpan: 1 },
    main: { col: 4, colSpan: 6, row: 3, rowSpan: 3 },
    side: { col: 10, colSpan: 3, row: 3, rowSpan: 3 },
    table: { col: 4, colSpan: 9, row: 6, rowSpan: 1 },
  },
  {
    // Calendar: sidebar + header + calendar grid + right agenda + bottom strip
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 3, row: 2, rowSpan: 5 },
    pageHeader: { col: 4, colSpan: 9, row: 2, rowSpan: 1 },
    kpiA: { col: 4, colSpan: 3, row: 3, rowSpan: 1 },
    kpiB: { col: 7, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 10, colSpan: 3, row: 3, rowSpan: 1 },
    main: { col: 4, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 11, colSpan: 2, row: 4, rowSpan: 2 },
    table: { col: 4, colSpan: 9, row: 6, rowSpan: 1 },
  },
  {
    // Builder: thin sidebar + big canvas + right properties + bottom log
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 7, row: 2, rowSpan: 1 },
    kpiA: { col: 10, colSpan: 3, row: 2, rowSpan: 1 },
    kpiB: { col: 3, colSpan: 4, row: 3, rowSpan: 1 },
    kpiC: { col: 7, colSpan: 3, row: 3, rowSpan: 1 },
    main: { col: 3, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 3, rowSpan: 3 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Reports: header + KPI row + split content + full table, with light nav
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 3, colSpan: 3, row: 3, rowSpan: 1 },
    kpiB: { col: 6, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 9, colSpan: 4, row: 3, rowSpan: 1 },
    main: { col: 3, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 4, rowSpan: 2 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Auth / Onboarding: centered panel + small left nav + bottom help bar
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 3, colSpan: 2, row: 3, rowSpan: 1 },
    kpiB: { col: 5, colSpan: 2, row: 3, rowSpan: 1 },
    kpiC: { col: 7, colSpan: 3, row: 3, rowSpan: 1 },
    main: { col: 3, colSpan: 7, row: 4, rowSpan: 2 },
    side: { col: 10, colSpan: 3, row: 3, rowSpan: 3 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Inbox: topbar + list column + message preview + right details + bottom actions
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 3, row: 2, rowSpan: 5 },
    pageHeader: { col: 4, colSpan: 4, row: 2, rowSpan: 1 },
    kpiA: { col: 8, colSpan: 5, row: 2, rowSpan: 1 },
    kpiB: { col: 4, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 7, colSpan: 6, row: 3, rowSpan: 1 },
    main: { col: 4, colSpan: 5, row: 4, rowSpan: 2 },
    side: { col: 9, colSpan: 4, row: 4, rowSpan: 2 },
    table: { col: 4, colSpan: 9, row: 6, rowSpan: 1 },
  },
  {
    // Pricing/Plans: no sidebar, three columns + footer table
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 3, colSpan: 3, row: 3, rowSpan: 2 },
    kpiB: { col: 6, colSpan: 4, row: 3, rowSpan: 2 },
    kpiC: { col: 10, colSpan: 3, row: 3, rowSpan: 2 },
    main: { col: 3, colSpan: 7, row: 5, rowSpan: 1 },
    side: { col: 10, colSpan: 3, row: 5, rowSpan: 1 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
  {
    // Split editor: left doc + right preview + bottom console
    topbar: { col: 1, colSpan: 12, row: 1, rowSpan: 1 },
    sidebar: { col: 1, colSpan: 2, row: 2, rowSpan: 5 },
    pageHeader: { col: 3, colSpan: 10, row: 2, rowSpan: 1 },
    kpiA: { col: 3, colSpan: 3, row: 3, rowSpan: 1 },
    kpiB: { col: 6, colSpan: 3, row: 3, rowSpan: 1 },
    kpiC: { col: 9, colSpan: 4, row: 3, rowSpan: 1 },
    main: { col: 3, colSpan: 6, row: 4, rowSpan: 2 },
    side: { col: 9, colSpan: 4, row: 4, rowSpan: 2 },
    table: { col: 3, colSpan: 10, row: 6, rowSpan: 1 },
  },
]

export function pickNextIndex(current: number, max: number) {
  if (max <= 1) return 0
  const next = Math.floor(Math.random() * (max - 1))
  return next >= current ? next + 1 : next
}

function samePlacement(a: CardPlacement, b: CardPlacement) {
  return a.col === b.col && a.colSpan === b.colSpan && a.row === b.row && a.rowSpan === b.rowSpan
}

function rectOf(p: CardPlacement) {
  const left = p.col
  const right = p.col + p.colSpan // exclusive
  const top = p.row
  const bottom = p.row + p.rowSpan // exclusive
  return { left, right, top, bottom }
}

function intersects(a: CardPlacement, b: CardPlacement) {
  const ra = rectOf(a)
  const rb = rectOf(b)
  const separated =
    ra.right <= rb.left || rb.right <= ra.left || ra.bottom <= rb.top || rb.bottom <= ra.top
  return !separated
}

function hasOverlaps(layout: LayoutVariant) {
  for (let i = 0; i < CARD_IDS.length; i += 1) {
    for (let j = i + 1; j < CARD_IDS.length; j += 1) {
      const a = layout[CARD_IDS[i]!]!
      const b = layout[CARD_IDS[j]!]!
      if (intersects(a, b)) return true
    }
  }
  return false
}

function hasDuplicatePlacements(layout: LayoutVariant) {
  const seen = new Set<string>()
  for (const id of CARD_IDS) {
    const p = layout[id]
    const key = `${p.col},${p.colSpan},${p.row},${p.rowSpan}`
    if (seen.has(key)) return true
    seen.add(key)
  }
  return false
}

function shuffled<T>(items: T[]) {
  const copy = items.slice()
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Reassigns placements between card ids so more tiles visibly move.
 * We keep the same set of rectangles (placements) but shuffle which card id gets which rectangle.
 */
export function shuffleCardPlacements(
  base: LayoutVariant,
  previous?: LayoutVariant,
  minMoved: number = Math.ceil((CARD_IDS.length * 2) / 3),
) {
  // Hard safety: if the base layout itself is invalid, do not attempt shuffles.
  if (hasOverlaps(base) || hasDuplicatePlacements(base)) return base

  // If no previous layout is provided, a single shuffle is enough.
  if (!previous) {
    const order = shuffled(CARD_IDS)
    const out = {} as LayoutVariant
    for (let i = 0; i < CARD_IDS.length; i += 1) {
      out[CARD_IDS[i]!] = base[order[i]!]!
    }
    return hasOverlaps(out) || hasDuplicatePlacements(out) ? base : out
  }

  // Try a few times to achieve a high "moved" count.
  for (let attempt = 0; attempt < 18; attempt += 1) {
    const order = shuffled(CARD_IDS)
    const out = {} as LayoutVariant
    for (let i = 0; i < CARD_IDS.length; i += 1) {
      out[CARD_IDS[i]!] = base[order[i]!]!
    }

    if (hasOverlaps(out) || hasDuplicatePlacements(out)) continue

    let moved = 0
    for (const id of CARD_IDS) {
      if (!samePlacement(out[id], previous[id])) moved += 1
    }

    if (moved >= minMoved) return out
  }

  // Fallback: return any shuffle even if movement threshold wasn't hit.
  const order = shuffled(CARD_IDS)
  const out = {} as LayoutVariant
  for (let i = 0; i < CARD_IDS.length; i += 1) {
    out[CARD_IDS[i]!] = base[order[i]!]!
  }
  return hasOverlaps(out) || hasDuplicatePlacements(out) ? base : out
}

