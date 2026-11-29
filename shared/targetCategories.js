export const TARGET_CATEGORIES = Object.freeze([
  '美股', 'A股', '港股', '日股', '稳健', '黄金', '加密', '期货', '现金',
])

export function normalizeTargetCategory(value) {
  const category = String(value ?? '').trim()
  const aliases = {
    Stable: '稳健', stable: '稳健', 基金: '稳健', Bond: '稳健', bond: '稳健', 债券: '稳健',
    Gold: '黄金', gold: '黄金',
    Future: '期货', future: '期货',
    Cash: '现金', cash: '现金',
    Crypto: '加密', crypto: '加密', 数字货币: '加密',
  }
  return Object.hasOwn(aliases, category) ? aliases[category] : (Object.hasOwn(aliases, category.toLowerCase()) ? aliases[category.toLowerCase()] : category)
}


// Older API responses may separate holdings and target rows under aliases.
export function normalizeTargetRows(rows) {
  const result = new Map()
  for (const row of rows) {
    const category = normalizeTargetCategory(row.category)
    const key = row.isTotal ? Symbol() : category
    const previous = result.get(key)
    if (!previous) {
      result.set(key, { ...row, category })
      continue
    }
    const marketValue = Math.round(((Number(previous.marketValue) || 0) + (Number(row.marketValue) || 0)) * 100) / 100
    const currentRatio = (previous.currentRatio || 0) + (row.currentRatio || 0)
    const targetRatio = row.targetRatio ?? previous.targetRatio ?? null
    result.set(key, { ...previous, marketValue, currentRatio, targetRatio, diff: targetRatio === null ? null : currentRatio - targetRatio })
  }
  return [...result.values()]
}
