// Presentation only: preserve the scoring engine and its full-precision totals.
export function formatScoreIssue(text) {
  const match = text.match(/^(.*?)：实际 ([\d.]+)%，目标 ([\d.]+)%，容忍 ([\d.]+) 个百分点，超额 ([\d.]+) 个百分点，扣 ([\d.]+) 分$/)
  if (!match) return { name: text, fields: [] }
  const [, name, ...values] = match
  const labels = ['实际占比', '目标占比', '容忍偏差', '超额偏离', '扣分']
  const units = ['%', '%', ' 个百分点', ' 个百分点', ' 分']
  return { name, fields: values.map((value, i) => [labels[i], `${Number(value).toFixed(2)}${units[i]}`]) }
}
