import { getHoldingCategory, getHoldingMarketValueCNY, getTargetDeviation } from './allocation.js'

function holdingText(row, key) {
  return String(row?.[key] ?? row?.[key[0].toLowerCase() + key.slice(1)] ?? '').trim()
}

function detailKey(value) {
  return String(value ?? '').trim().toLocaleUpperCase('zh-CN')
}

function isOtherDetail(value) {
  return /^(其他|其它|OTHER|OTHERS)$/.test(detailKey(value))
}

export function buildTargetBreakdown(holdings, category, label, targets) {
  const categoryHoldings = holdings.filter((holding) => {
    const holdingCategory = getHoldingCategory(holdingText(holding, 'AssetType'), holdingText(holding, 'Market'))
    return holdingCategory === category
  })
  const categoryTotal = categoryHoldings.reduce((sum, holding) => sum + getHoldingMarketValueCNY(holding), 0)
  const matchedIndexes = new Set()
  const otherTarget = targets.find((targetItem) => isOtherDetail(targetItem.name))
  const items = targets.filter((targetItem) => targetItem !== otherTarget).map((targetItem) => {
    const targetKey = detailKey(targetItem.name)
    let marketValue = 0
    categoryHoldings.forEach((holding, index) => {
      const candidates = [holdingText(holding, 'Symbol'), holdingText(holding, 'Name')].map(detailKey)
      if (candidates.includes(targetKey)) {
        marketValue += getHoldingMarketValueCNY(holding)
        matchedIndexes.add(index)
      }
    })
    const currentRatio = categoryTotal ? marketValue / categoryTotal : 0
    const deviation = getTargetDeviation(currentRatio, targetItem.targetRatio)
    return {
      name: targetItem.name,
      marketValue: Math.round(marketValue * 100) / 100,
      currentRatio,
      targetRatio: targetItem.targetRatio,
      diff: deviation.difference,
      status: deviation.status,
    }
  })

  const otherMarketValue = categoryHoldings.reduce((sum, holding, index) => (
    matchedIndexes.has(index) ? sum : sum + getHoldingMarketValueCNY(holding)
  ), 0)
  if (otherTarget || otherMarketValue !== 0) {
    const currentRatio = categoryTotal ? otherMarketValue / categoryTotal : 0
    const targetRatio = otherTarget?.targetRatio ?? null
    const deviation = getTargetDeviation(currentRatio, targetRatio)
    items.push({
      name: otherTarget?.name || '其他',
      marketValue: Math.round(otherMarketValue * 100) / 100,
      currentRatio,
      targetRatio,
      diff: deviation.difference,
      status: deviation.status,
    })
  }
  return { label, configuredRatio: targets.reduce((sum, item) => sum + item.targetRatio, 0), marketValue: Math.round(categoryTotal * 100) / 100, items }
}
