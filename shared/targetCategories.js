export const TARGET_CATEGORIES = Object.freeze([
  '美股', 'A股', '港股', '日股', '稳健', '黄金', '加密', '期货', '现金',
])

export function normalizeTargetCategory(value) {
  const category = String(value ?? '').trim()
  const aliases = {
    Stable: '稳健', stable: '稳健', 基金: '稳健', Bond: '稳健', bond: '稳健', 债券: '稳健', 债基: '稳健',
    Gold: '黄金', gold: '黄金',
    Future: '期货', future: '期货',
    Cash: '现金', cash: '现金',
    Crypto: '加密', crypto: '加密', 虚拟币: '加密', 数字货币: '加密',
  }
  return aliases[category] || category
}
