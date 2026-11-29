// 资产计算工具
// 实盘模式从 API / 本地缓存加载，演示模式使用内置 demo 数据。

import { getMergedHistory, getCurrentPeak, setCachedHistory } from './snapshot.js'
import { fetchHoldings, fetchHistory } from './dataStore.js'
import { aggregateHoldingsByCategory, getHoldingCategory, getHoldingMarketValueCNY } from '../../shared/allocation.js'

// 检查是否演示模式
function isDemoMode() {
  try { return localStorage.getItem('youshu-demo-mode') === 'true' } catch { return false }
}

// 从 localStorage 同步读取缓存的持仓数据，避免首次渲染显示老数据
function getCachedHoldings() {
  // 演示模式下不读取缓存，避免先显示实盘数据再闪烁
  if (isDemoMode()) return null
  try {
    const raw = localStorage.getItem('asset-monitor:holdings')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed?.holdings?.length) {
        return parsed.holdings.map((holding) => ['基金', 'Stable', 'stable', '债券', '债基', 'Bond', 'bond'].includes(holding.assetType)
          ? { ...holding, assetType: '稳健' }
          : ['虚拟币', 'Crypto', 'crypto', '数字货币'].includes(holding.assetType) ? { ...holding, assetType: '加密' } : holding)
      }
    }
  } catch { /* ignore */ }
  return null
}

// 当前生效的持仓数据（优先使用上次缓存）
let activeHoldings = getCachedHoldings() || []

// 设置当前生效的持仓数据
export function setActiveHoldings(holdings) {
  activeHoldings = holdings || []
}

export function getActiveHoldings() {
  return activeHoldings
}

// 单项持仓的人民币市值
export function holdingMarketValue(h) {
  return getHoldingMarketValueCNY(h)
}

// 持仓总额（人民币）
export function totalMarketValue() {
  return activeHoldings.reduce((sum, h) => sum + holdingMarketValue(h), 0)
}

// 按资产大类聚合（股票拆分为美股/A股/港股/日股）
export function groupByCategory() {
  const { categoryTotals, total } = aggregateHoldingsByCategory(activeHoldings)
  const counts = new Map()
  for (const holding of activeHoldings) {
    const category = getHoldingCategory(holding.assetType, holding.market)
    counts.set(category, (counts.get(category) || 0) + 1)
  }
  // 按金额从大到小排序
  return Array.from(categoryTotals.entries())
    .map(([category, marketValue]) => ({
      category,
      count: counts.get(category) || 0,
      marketValue: Math.round(marketValue * 100) / 100,
      ratio: total ? (marketValue / total) * 100 : 0,
    }))
    .sort((a, b) => b.marketValue - a.marketValue)
}

// ===== 历史数据 =====

export function getHistory() {
  return getMergedHistory()
}

// 提取某类资产的历史数据（用于各类资产详情页的趋势图）
// categoryKey 取值: 'us', 'crypto', 'bond', 'future', 'cn', 'gold', 'jp', 'hk', 'cash'
export function getCategoryHistory(categoryKey) {
  const all = getMergedHistory()
  return all
    .filter((d) => d.categories && d.categories[categoryKey] !== undefined)
    .map((d) => ({
      date: d.date,
      total: d.categories[categoryKey],
    }))
}

export function getPeak() {
  return getCurrentPeak()
}

function latestSnapshot() {
  const h = getHistory()
  if (!h.length) return null
  return h[h.length - 1]
}

// 计算区间涨跌
function calcRangeChange(days) {
  const h = getHistory()
  if (h.length < 2) {
    return { change: 0, changePct: 0, start: null, end: null, startValue: 0, endValue: 0 }
  }
  const endIdx = h.length - 1
  const endValue = h[endIdx].total
  const endDate = h[endIdx].date

  const endMs = new Date(endDate).getTime()
  const targetMs = endMs - days * 24 * 60 * 60 * 1000
  let startIdx = 0
  let found = false
  for (let i = endIdx - 1; i >= 0; i--) {
    const ms = new Date(h[i].date).getTime()
    if (ms <= targetMs) {
      startIdx = i
      found = true
      break
    }
  }
  if (!found) startIdx = 0
  const startValue = h[startIdx].total
  const change = endValue - startValue
  const changePct = startValue ? (change / startValue) * 100 : 0
  return {
    change,
    changePct,
    start: h[startIdx].date,
    end: endDate,
    startValue,
    endValue,
  }
}

export function change7d() {
  return calcRangeChange(7)
}

export function change30d() {
  return calcRangeChange(30)
}

// 今年以来涨跌
export function changeYtd() {
  const h = getHistory()
  if (h.length < 2) {
    return { change: 0, changePct: 0, start: null, end: null, startValue: 0, endValue: 0 }
  }
  const endIdx = h.length - 1
  const endValue = h[endIdx].total
  const endDate = h[endIdx].date

  // 今年1月1日
  const yearStart = new Date(endDate).getFullYear() + '-01-01'
  const yearStartMs = new Date(yearStart).getTime()

  let startIdx = 0
  for (let i = endIdx - 1; i >= 0; i--) {
    const ms = new Date(h[i].date).getTime()
    if (ms <= yearStartMs) {
      startIdx = i
      break
    }
  }
  const startValue = h[startIdx].total
  const change = endValue - startValue
  const changePct = startValue ? (change / startValue) * 100 : 0
  return {
    change,
    changePct,
    start: h[startIdx].date,
    end: endDate,
    startValue,
    endValue,
  }
}

const DRAWDOWN_NOISE_TOLERANCE = 0.05

function roundCurrency(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100
}

export function drawdownFromPeak() {
  // History 按分保存；当前持仓也先统一到分，避免两种精度产生 0.01～0.02 元伪回撤。
  const current = roundCurrency(totalMarketValue())
  const peak = getCurrentPeak()
  const peakValue = roundCurrency(peak.value)
  const change = roundCurrency(current - peakValue)
  if (change >= -DRAWDOWN_NOISE_TOLERANCE) {
    return {
      change: 0,
      changePct: 0,
      peakValue,
      peakDate: peak.date,
      currentValue: current,
    }
  }
  const changePct = peakValue ? (change / peakValue) * 100 : 0
  return {
    change,
    changePct,
    peakValue,
    peakDate: peak.date,
    currentValue: current,
  }
}

// 以最新有效资产快照为截止日，滚动 365 天；沿用总资产余额口径（非现金流调整净值）。
// 最大回撤按百分比选择，金额与百分比始终来自同一组先峰后谷。
export function maxDrawdown1y(history = getHistory()) {
  const rows = history.filter((row) => /^\d{4}-\d{2}-\d{2}$/.test(row?.date) && Number.isFinite(Date.parse(row.date)) && row.total !== null && row.total !== '' && Number.isFinite(Number(row.total)) && Number(row.total) >= 0)
    .map((row) => ({ date: row.date, total: roundCurrency(row.total) }))
    .sort((a, b) => a.date.localeCompare(b.date))
  const cutoff = Date.parse(rows.at(-1)?.date) - 365 * 86400000
  const window = rows.filter((row) => Date.parse(row.date) >= cutoff)
  let peak = null
  let result = { change: 0, changePct: 0, peakDate: null, troughDate: null }
  for (const row of window) {
    if (!peak || row.total > peak.total) peak = row
    if (peak.total <= 0) continue
    const change = roundCurrency(row.total - peak.total)
    const changePct = change / peak.total * 100
    if (change < -DRAWDOWN_NOISE_TOLERANCE && changePct < result.changePct) {
      result = { change, changePct, peakDate: peak.date, troughDate: row.date }
    }
  }
  return result
}

export function currentTotal() {
  return totalMarketValue()
}

function previousDate(dateString) {
  const date = new Date(`${dateString}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return null
  date.setUTCDate(date.getUTCDate() - 1)
  return date.toISOString().slice(0, 10)
}

// 今日盈亏与收益日历口径一致：最新一天总资产减去前一自然日总资产。
export function changeToday() {
  const history = getHistory()
  const currentSnapshot = history.at(-1)
  const currentValue = Number(currentSnapshot?.total)
  const yesterday = previousDate(currentSnapshot?.date)
  let previousSnapshot = null
  for (let index = history.length - 2; index >= 0; index -= 1) {
    if (history[index]?.date === yesterday) {
      previousSnapshot = history[index]
      break
    }
  }
  const startValue = Number(previousSnapshot?.total)
  if (!Number.isFinite(currentValue) || !Number.isFinite(startValue)) {
    return { change: null, changePct: null, startValue: null, currentValue: Number.isFinite(currentValue) ? currentValue : null, startDate: null }
  }
  const change = Math.round((currentValue - startValue) * 100) / 100
  return {
    change,
    changePct: startValue ? (change / startValue) * 100 : 0,
    startValue,
    currentValue,
    startDate: previousSnapshot.date,
  }
}

export function lastUpdateDate() {
  const last = latestSnapshot()
  return last ? last.date : null
}

// ===== 动态加载（从 Google Sheets / 本地缓存） =====

export async function loadHoldingsData({ forceRefresh = false } = {}) {
  const holdingsResult = await fetchHoldings({ forceRefresh })
  setActiveHoldings(holdingsResult.holdings)
  return holdingsResult
}

export async function loadHistoryData({ forceRefresh = false } = {}) {
  const historyResult = await fetchHistory({ forceRefresh })
  setCachedHistory(historyResult.history)
  return historyResult
}
