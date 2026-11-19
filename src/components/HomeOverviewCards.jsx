import { Capacitor } from '@capacitor/core'
import { useEffect, useMemo, useRef, useState } from 'react'
import { fetchTarget, getCachedTargetResult, TARGET_UPDATED_EVENT } from '../utils/dataStore.js'
import { formatChange, formatPercent } from '../utils/format.js'
import { getActiveHoldings, holdingMarketValue } from '../utils/asset.js'
import { getTargetAllocationStatus } from '../utils/targetAllocation.js'
import { calculateHealthScore } from '../utils/healthScore.js'
import AppDialog from './AppDialog.jsx'
import { formatScoreIssue } from '../utils/healthScorePresentation.js'

function polarPoint(radius, angle) {
  const radians = (angle * Math.PI) / 180
  return { x: 64 + radius * Math.cos(radians), y: 64 + radius * Math.sin(radians) }
}

function ringSegmentPath(startAngle, endAngle) {
  const outerStart = polarPoint(57, startAngle)
  const outerEnd = polarPoint(57, endAngle)
  const innerEnd = polarPoint(35, endAngle)
  const innerStart = polarPoint(35, startAngle)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A 57 57 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A 35 35 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
    'Z',
  ].join(' ')
}

export function StatMini({ label, change, changePct, valuesHidden = false }) {
  const isUp = Number(change) > 0
  const isDown = Number(change) < 0
  const color = valuesHidden ? 'text-gray-500' : isUp ? 'text-red-500' : isDown ? 'text-green-600' : 'text-gray-500'
  const bg = valuesHidden ? 'bg-gray-50 dark:bg-gray-700/60' : isUp ? 'bg-red-50' : isDown ? 'bg-green-50' : 'bg-gray-50'
  const cardGradient = valuesHidden ? '' : isUp
    ? 'bg-gradient-to-b from-red-100/90 via-red-50/60 to-red-50/25 dark:from-red-500/[0.20] dark:via-red-500/[0.10] dark:to-red-500/[0.04]'
    : isDown
      ? 'bg-gradient-to-b from-green-100/90 via-green-50/60 to-green-50/25 dark:from-green-500/[0.20] dark:via-green-500/[0.10] dark:to-green-500/[0.04]'
      : ''
  return (
    <div className={`card home-stat-card w-full flex flex-col justify-center items-center sm:items-start text-center sm:text-left p-2 sm:p-5 min-h-[85px] sm:min-h-[132px] ${cardGradient}`}>
      <div className="relative flex w-full items-center justify-center">
        <div className="home-stat-label text-center text-xs font-medium text-gray-500">{label}</div>
        <span className={`absolute right-0 hidden h-2 w-2 rounded-full sm:block ${isUp ? 'bg-red-400' : isDown ? 'bg-green-500' : 'bg-slate-300'}`} />
      </div>
      <div className={`home-stat-value font-num mt-2 text-base font-medium sm:mt-3 ${color}`}>{valuesHidden ? '******' : formatChange(change)}</div>
      <div className="mt-2 flex items-center gap-1.5">
        <span className={`home-stat-badge font-num inline-flex items-center gap-0.5 px-1.5 sm:px-2.5 py-1 rounded sm:rounded-lg text-xs font-medium ${bg} ${color}`}>
          {!valuesHidden && isUp && <span>▲</span>} {!valuesHidden && isDown && <span>▼</span>} {valuesHidden ? '******' : formatPercent(Math.abs(changePct))}
        </span>
      </div>
    </div>
  )
}

export function CurrencyCard({ refreshKey = 0 }) {
  const holdings = useMemo(() => getActiveHoldings(), [refreshKey])
  const pieData = useMemo(() => {
    const cryptoAmount = holdings.filter((holding) => holding.assetType === '虚拟币')
      .reduce((sum, holding) => sum + holdingMarketValue(holding), 0)
    let cnyAmount = 0
    let usdAmount = 0
    let hkdAmount = 0
    for (const holding of holdings) {
      if (holding.assetType === '虚拟币') continue
      const value = holdingMarketValue(holding)
      if (holding.currency === 'CNY') cnyAmount += value
      else if (holding.currency === 'USD') usdAmount += value
      else if (holding.currency === 'HKD') hkdAmount += value
    }
    const items = [
      { name: '人民币', value: Math.round(cnyAmount), color: '#ef4444' },
      { name: '美元', value: Math.round(usdAmount), color: '#3b82f6' },
      { name: '港币', value: Math.round(hkdAmount), color: '#8b5cf6' },
      { name: '虚拟币', value: Math.round(cryptoAmount), color: '#f97316' },
    ].filter((item) => item.value > 0).sort((a, b) => b.value - a.value)
    const total = items.reduce((sum, item) => sum + item.value, 0)
    return items.map((item) => ({ ...item, ratio: total ? (item.value / total) * 100 : 0 }))
  }, [holdings])

  const ring = useMemo(() => {
    let angle = -90
    const segments = pieData.map((item) => {
      const span = (item.ratio / 100) * 360
      const segment = { color: item.color, startAngle: angle, endAngle: angle + span }
      angle += span
      return segment
    })
    return segments
  }, [pieData])

  return (
    <div className="card currency-card w-full h-[200px] flex flex-col px-3 pt-2 pb-2 sm:p-5">
      <div className="text-base font-semibold text-gray-800 dark:text-gray-200">货币比例</div>
      <div className="currency-card-content flex-1 flex flex-col justify-center items-center gap-2 min-h-0">
        <svg viewBox="0 0 128 128" className="currency-ring h-24 w-24 shrink-0">
          <circle cx="64" cy="64" r="46" fill="none" strokeWidth="22" className="stroke-gray-200 dark:stroke-gray-700" />
          {ring.length === 1
            ? <circle cx="64" cy="64" r="46" fill="none" stroke={ring[0].color} strokeWidth="22" />
            : ring.map((segment, index) => <path key={index} d={ringSegmentPath(segment.startAngle, segment.endAngle)} fill={segment.color} />)}
        </svg>
        <div className="currency-legend -mx-2 grid w-[calc(100%+16px)] shrink-0 grid-cols-[max-content_max-content] justify-center gap-x-4 gap-y-0 leading-[14px]">
          {pieData.map((item) => (
            <div key={item.name} className="currency-legend-item flex h-[14px] items-center gap-1 text-xs font-medium">
              <span className="flex shrink-0 items-center gap-1 whitespace-nowrap text-gray-600 dark:text-gray-400">
                <span className="currency-legend-dot w-2 h-2 rounded-full inline-block shrink-0" style={{ backgroundColor: item.color }} />
                <span>{item.name}</span>
              </span>
              <span className="text-gray-800 dark:text-gray-200 font-medium shrink-0">{Math.round(item.ratio)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function futuresMultiplier(symbol) {
  if (!symbol) return 1
  if (symbol.startsWith('IC') || symbol.startsWith('IM')) return 200
  if (symbol.startsWith('IF') || symbol.startsWith('IH')) return 300
  return 1
}

function marginRiskMarkerPosition(rate) {
  const value = Math.max(0, Number(rate) || 0)
  if (value <= 50) return 0
  if (value <= 70) return ((value - 50) / 20) * (100 / 3)
  if (value <= 75) return (100 / 3) + ((value - 70) / 5) * (100 / 3)
  if (value <= 90) return (200 / 3) + ((value - 75) / 15) * (100 / 3)
  return 100
}

function useAnimatedScore(targetScore) {
  const [displayScore, setDisplayScore] = useState(null)
  const currentRef = useRef(null)

  useEffect(() => {
    if (targetScore === null) {
      currentRef.current = null
      setDisplayScore(null)
      return undefined
    }
    const start = currentRef.current === null ? 100 : currentRef.current
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || start === targetScore) {
      currentRef.current = targetScore
      setDisplayScore(targetScore)
      return undefined
    }
    const startedAt = performance.now()
    let frame = 0
    const animate = (now) => {
      const progress = Math.min(1, (now - startedAt) / 850)
      const eased = 1 - ((1 - progress) ** 3)
      const next = progress === 1 ? targetScore : Math.round(start + (targetScore - start) * eased)
      currentRef.current = next
      setDisplayScore(next)
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [targetScore])

  return displayScore
}

export function HealthCard({ refreshKey = 0, targetRefreshKey = 0, isRefreshing = false }) {
  const [scoreDialogOpen, setScoreDialogOpen] = useState(false)
  const [targetRefreshing, setTargetRefreshing] = useState(false)
  const [targetState, setTargetState] = useState(() => {
    const cached = getCachedTargetResult()
    return { target: cached?.target || [], targetDetails: cached?.targetDetails || [] }
  })
  const previousTargetRefreshKeyRef = useRef(targetRefreshKey)

  useEffect(() => {
    const handleTargetUpdated = (event) => setTargetState((current) => ({ ...current, target: event.detail || [] }))
    window.addEventListener(TARGET_UPDATED_EVENT, handleTargetUpdated)
    return () => window.removeEventListener(TARGET_UPDATED_EVENT, handleTargetUpdated)
  }, [])

  useEffect(() => {
    let cancelled = false
    const forceRefresh = previousTargetRefreshKeyRef.current !== targetRefreshKey
    previousTargetRefreshKeyRef.current = targetRefreshKey
    const cached = getCachedTargetResult()
    if (cached?.target?.length) setTargetState({ target: cached.target, targetDetails: cached.targetDetails || [] })
    setTargetRefreshing(true)
    const timer = window.setTimeout(() => {
      fetchTarget({ forceRefresh })
        .then((data) => { if (!cancelled) setTargetState({ target: data.target || [], targetDetails: data.targetDetails || [] }) })
        .catch(() => {})
        .finally(() => { if (!cancelled) setTargetRefreshing(false) })
    }, cached && !forceRefresh ? 1000 : 0)
    return () => { cancelled = true; window.clearTimeout(timer) }
  }, [targetRefreshKey])
  const holdings = useMemo(() => getActiveHoldings(), [refreshKey])

  const liveMetrics = useMemo(() => {
    const over = []
    const under = []
    for (const row of targetState.target) {
      if (row.isTotal || row.targetRatio === null || row.diff === null) continue
      const { status } = getTargetAllocationStatus(row.currentRatio, row.targetRatio)
      if (status === 'over') over.push(row.category)
      if (status === 'under') under.push(row.category)
    }
    let maxUsage = 0
    let maxIcUsage = 0
    let icDataMissing = false
    for (const holding of holdings.filter((item) => item.assetType === '期货')) {
      const margin = holdingMarketValue(holding)
      const contractValue = Math.abs((holding.price || 0) * (holding.quantity || 0) * futuresMultiplier(holding.symbol))
      if (String(holding.symbol || '').toUpperCase().startsWith('IC') && (!(margin > 0) || !(Number(holding.price) > 0) || holding.quantity === null || holding.quantity === undefined || !Number.isFinite(Number(holding.quantity)))) icDataMissing = true
      const usageRate = margin ? (contractValue * 0.14 / margin) * 100 : 0
      if (usageRate > maxUsage) maxUsage = usageRate
      if (String(holding.symbol || '').toUpperCase().startsWith('IC') && usageRate > maxIcUsage) maxIcUsage = usageRate
    }
    return { overCategories: over, underCategories: under, futureUsageRate: maxUsage, icFutureUsageRate: icDataMissing ? null : maxIcUsage }
  }, [holdings, targetState.target])
  const [displayMetrics, setDisplayMetrics] = useState(liveMetrics)
  useEffect(() => {
    if (!isRefreshing && !targetRefreshing) setDisplayMetrics(liveMetrics)
  }, [isRefreshing, liveMetrics, targetRefreshing])
  const { overCategories, underCategories, futureUsageRate, icFutureUsageRate } = displayMetrics

  const healthScore = useMemo(() => calculateHealthScore({
    targetRows: targetState.target,
    targetDetails: targetState.targetDetails,
    icMarginUsageRate: liveMetrics.icFutureUsageRate,
    holdingsAvailable: holdings.length > 0,
  }), [liveMetrics.icFutureUsageRate, targetState, holdings])
  const scoreReady = targetState.target.length > 0
  const displayScore = useAnimatedScore(scoreReady ? healthScore.score : null)

  const usageColor = icFutureUsageRate === null ? '#d97706' : futureUsageRate > 75 ? '#ef4444' : futureUsageRate > 70 ? '#eab308' : '#10b981'
  const usageText = icFutureUsageRate === null ? '数据不完整' : futureUsageRate > 75 ? '危险' : futureUsageRate > 70 ? '警戒' : '安全'
  const icUsageText = icFutureUsageRate > 85 ? '严重危险' : icFutureUsageRate > 75 ? '危险' : icFutureUsageRate > 70 ? '警戒' : '安全'
  const markerPosition = Math.min(98.5, Math.max(1.5, marginRiskMarkerPosition(futureUsageRate)))
  return (
    <>
    <div className="card health-card w-full h-[200px] flex flex-col px-3 pt-2 pb-2 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div><div className="text-base font-semibold text-gray-800 dark:text-gray-200">账户健康度</div>{healthScore.dataWarnings.length > 0 && <div className="text-[10px] text-amber-600">评分数据不完整</div>}</div>
        <button type="button" onClick={() => setScoreDialogOpen(true)} disabled={!scoreReady} className="font-num flex shrink-0 items-baseline rounded-lg bg-transparent px-1 py-0.5 text-gray-900 [-webkit-tap-highlight-color:transparent] disabled:cursor-default dark:text-gray-100" title="查看账户健康度扣分细则" aria-label={scoreReady ? `账户健康度 ${healthScore.score} 分，点击查看扣分细则` : '账户健康度加载中'}>
          <span className="health-score text-[36px] font-medium leading-none">{displayScore ?? '--'}</span>{scoreReady && <span className="health-score-unit ml-0.5 text-[11px] font-medium">分</span>}
        </button>
      </div>
      <div className="health-card-content mt-[14px] flex flex-1 flex-col text-xs font-medium text-gray-600 dark:text-gray-300">
        <div className="health-allocation-row leading-4"><span>减持：</span>{overCategories.length ? overCategories.map((category, index) => <span key={category} className="text-red-500 font-medium">{index > 0 ? '、' : ''}{category}</span>) : <span className="text-gray-400">无</span>}</div>
        <div className="health-allocation-row leading-4"><span>加仓：</span>{underCategories.length ? underCategories.map((category, index) => <span key={category} className="text-green-600 font-medium">{index > 0 ? '、' : ''}{category}</span>) : <span className="text-gray-400">无</span>}</div>
        <div className="my-4 border-t border-gray-100" />
        <div className="flex -translate-y-1.5 items-center justify-between">
          <span>期货保证金</span>
          <span className="font-medium" style={{ color: usageColor }}>{icFutureUsageRate === null ? '--' : `${futureUsageRate.toFixed(1)}%`} · {usageText}</span>
        </div>
        <div className="relative pt-2" aria-label={`保证金风险：${usageText}，使用率 ${futureUsageRate.toFixed(1)}%`}>
          <span className="absolute top-0 h-2 w-2 -translate-x-1/2 rotate-45 rounded-[1px]" style={{ left: `${markerPosition}%`, backgroundColor: usageColor }} aria-hidden="true" />
          <div className="flex h-2.5 gap-1 overflow-hidden rounded-full">
            <span className="flex-1 bg-emerald-500" />
            <span className="flex-1 bg-amber-400" />
            <span className="flex-1 bg-red-500" />
          </div>
          <div className="margin-risk-labels font-num-regular mt-1 flex text-[9px] leading-none text-gray-400">
            <span className="flex-1 text-left">安全 ≤70%</span>
            <span className="flex-1 text-center">警戒 70–75%</span>
            <span className="flex-1 text-right">危险 &gt;75%</span>
          </div>
        </div>
      </div>
    </div>
    <AppDialog open={scoreDialogOpen} onClose={() => setScoreDialogOpen(false)} title="账户健康度评分" description="满分 100 分，最低 5 分" ariaLabel="账户健康度扣分细则" maxWidth="sm:max-w-md">
      <div className="space-y-3">
        {healthScore.dataWarnings.length > 0 && <p className="text-xs text-amber-600">评分数据不完整，当前分数仅供参考：{healthScore.dataWarnings.join("；")}</p>}
        <div className="flex items-end justify-between rounded-xl bg-gray-50 px-4 py-4 dark:bg-gray-700/35">
          <div><div className="text-xs text-gray-400">当前评分</div><div className="mt-1 text-sm text-gray-600 dark:text-gray-300">净扣 {100 - healthScore.score} 分</div></div>
          <div className="font-num flex items-baseline text-gray-900 dark:text-gray-100"><span className="text-4xl font-semibold leading-none">{healthScore.score}</span><span className="ml-1 text-sm font-medium">分</span></div>
        </div>

        {Capacitor.isNativePlatform() ? <>
        <ScoreDetailRow title="大类资产配置" deduction={healthScore.majorDeduction} rules={[`${healthScore.majorIssueCount} 项超配或低配`, '扣分：超额偏离百分点合计 × 2', '本项最多扣 50 分']} items={healthScore.majorIssues} />
        <ScoreDetailRow title="小类资产配置" deduction={healthScore.detailDeduction} rules={[`${healthScore.detailIssueCount} 项超配或低配`, '扣分：类内超额偏离百分点 × 大类目标与实际占比的较大值 × 1.5', '本项最多扣 30 分']} items={healthScore.detailIssues} />
        <ScoreDetailRow title="IC 期货保证金" deduction={healthScore.marginDeduction} rules={[
          icFutureUsageRate === null ? '当前使用率：数据不完整' : `当前使用率：${icFutureUsageRate.toFixed(2)}% · ${icUsageText}`,
          '按 14% 保证金率估算',
          '≤70%：不扣分',
          '70%～75%：每个百分点扣 1 分',
          '75%～80%：每个百分点扣 2 分',
          '80%～85%：每个百分点扣 3 分',
          '85% 以上：每个百分点扣 3 分',
          '分段累加，本项最多扣 60 分',
        ]} />

        <section className="space-y-2 px-1 text-xs leading-5 text-gray-500 dark:text-gray-400" aria-label="通用评分规则">
          <h4 className="font-medium">通用规则</h4>
          <p>现金、期货、黄金不计细分评分；其他未设目标时不扣分、不提示缺失。</p>
          <p>容忍幅度为目标占比的 40%，最低 0.5、最高 2 个百分点。</p>
          <p>容忍区间内不扣分，仅超出部分连续扣分。</p>
          <p>明细统一保留两位小数；各项按计算精度累计后四舍五入，总分为 5～100 的整数。</p>
        </section>
        </> : <>
        <LegacyScoreDetailRow title="大类资产配置" deduction={healthScore.majorDeduction} description={`${healthScore.majorIssueCount} 项超配或低配 · 超额偏离百分点合计 × 2 · 最多扣 50 分`} items={healthScore.majorIssues} />
        <LegacyScoreDetailRow title="小类资产配置" deduction={healthScore.detailDeduction} description={`${healthScore.detailIssueCount} 项超配或低配 · 类内超额偏离百分点 × 大类目标与实际占比的较大值 × 1.5 · 最多扣 30 分`} items={healthScore.detailIssues} />
        <LegacyScoreDetailRow title="IC 期货保证金" deduction={healthScore.marginDeduction} description={`${icFutureUsageRate === null ? '数据不完整' : `${icFutureUsageRate.toFixed(1)}% · ${icUsageText}`} · 14% 保证金率估算 · ≤70% 不扣分；70%～75%、75%～80%、80%～85%、85% 以上每个百分点分别扣 1/2/3/3 分，分段累加，最多扣 60 分`} />

        <p className="px-1 text-xs leading-5 text-gray-400">现金、期货、黄金不计细分评分；其他未设目标时不扣分、不提示缺失。容忍幅度为目标占比的 40%，最低 0.5、最高 2 个百分点；区间内不扣分，超出部分连续扣分。各项按计算精度累计后四舍五入，总分为 5～100 的整数。</p>
        </>}
      </div>
    </AppDialog>
    </>
  )
}

export function ScoreDetailRow({ title, deduction, rules = [], items = [] }) {
  return (
    <section className="min-w-0 rounded-xl border border-gray-100 px-4 py-3.5 dark:border-gray-700">
      <div className="flex items-center justify-between gap-3"><h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h4><span className={`font-num shrink-0 text-base font-semibold ${deduction > 0 ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>{deduction > 0 ? `-${deduction.toFixed(2)} 分` : deduction < 0 ? `+${(-deduction).toFixed(2)} 分` : '不扣分'}</span></div>
      <ul className="mt-2 space-y-1 text-xs leading-5 text-gray-500 dark:text-gray-400" aria-label={`${title}规则`}>{rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
      {items.length > 0 && <ul className="mt-3 space-y-2" aria-label={`${title}扣分明细`}>{items.map((text, index) => {
        const issue = formatScoreIssue(text)
        return <li key={`${issue.name}-${index}`} className="min-w-0 rounded-lg bg-gray-50 p-3 dark:bg-gray-700/35">
          <h5 className="break-words text-xs font-semibold leading-5 text-gray-800 dark:text-gray-200">{issue.name}</h5>
          <dl className="mt-2 space-y-1 text-xs leading-5">{issue.fields.map(([label, value]) => <div key={label} className="flex items-baseline justify-between gap-2"><dt className="shrink-0 text-gray-500 dark:text-gray-400">{label}</dt><dd className={`font-num text-right ${label === '扣分' ? 'font-medium text-red-500' : 'text-gray-700 dark:text-gray-300'}`}>{value}</dd></div>)}</dl>
        </li>
      })}</ul>}
    </section>
  )
}


export function LegacyScoreDetailRow({ title, deduction, description, items = [] }) {
  return (
    <section className="rounded-xl border border-gray-100 px-4 py-3.5 dark:border-gray-700">
      <div className="flex items-center justify-between gap-3"><h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h4><span className={`font-num text-base font-semibold ${deduction > 0 ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>{deduction > 0 ? `-${Number(deduction.toFixed(2))} 分` : deduction < 0 ? `+${-deduction} 分` : '不扣分'}</span></div>
      <p className="mt-1 text-xs leading-5 text-gray-400">{description}</p>
      {items.length > 0 && <p className="mt-2 text-xs leading-5 text-gray-600 dark:text-gray-300">涉及：{items.join('、')}</p>}
    </section>
  )
}
