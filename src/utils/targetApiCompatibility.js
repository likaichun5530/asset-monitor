import { buildTargetBreakdown } from '../../shared/targetBreakdown.js'
import { normalizeTargetCategory, normalizeTargetRows as mergeRows } from '../../shared/targetCategories.js'

// Temporary input adapter for the deployed API, not a supported UI category.
export function normalizeApiCategory(value) {
  const key = String(value ?? '').trim()
  return key === '虚拟币' ? '加密' : normalizeTargetCategory(key)
}

export function normalizeTargetRows(rows) {
  return mergeRows(rows.map(row => ({ ...row, category: normalizeApiCategory(row.category) })))
}

// Only repair the legacy zero-allocation response when the summary has holdings.
export function needsTargetDetailRepair(detail, rows) {
  return detail.category === '加密' && detail.allocation?.marketValue === 0 &&
    rows.some(row => row.category === '加密' && Number(row.marketValue) !== 0)
}

export function repairTargetDetails(details, rows, holdings) {
  return details.map(detail => {
    const category = normalizeApiCategory(detail.category)
    const normalized = category === detail.category ? detail : { ...detail, category }
    if (!needsTargetDetailRepair(normalized, rows)) return normalized
    const targets = detail.allocation.items.filter(item => Number.isFinite(item.targetRatio))
    const compatible = holdings.map(holding => ({ ...holding, assetType: normalizeApiCategory(holding.assetType) }))
    const allocation = buildTargetBreakdown(compatible, category, category, targets)
    const summary = rows.find(row => row.category === category)
    return Math.abs(allocation.marketValue - Number(summary.marketValue)) <= 0.01
      ? { ...normalized, allocation } : normalized
  })
}
