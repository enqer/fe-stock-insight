type SparklineProps = {
  data: number[]
  colorByTrend?: boolean
}

const WIDTH = 96
const HEIGHT = 28
const VERTICAL_PADDING = 2
const DRAWABLE_HEIGHT = HEIGHT - 2 * VERTICAL_PADDING

function trendToneClass(data: number[]) {
  if (data[data.length - 1] >= data[0]) return 'text-gain'
  return 'text-loss'
}

export function Sparkline({ data, colorByTrend = true }: SparklineProps) {
  if (data.length < 2) return null

  const min = Math.min(...data)
  const valueRange = Math.max(...data) - min || 1
  const points = data.map((x, i) => {
    const left = (i / (data.length - 1)) * WIDTH
    const top = HEIGHT - VERTICAL_PADDING - ((x - min) / valueRange) * DRAWABLE_HEIGHT
    return `${left.toFixed(1)} ${top.toFixed(1)}`
  })
  const linePath = `M${points.join('L')}`
  const tone = colorByTrend ? trendToneClass(data) : 'text-chart-1'

  return (
    <svg
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
      className={`block shrink-0 ${tone}`}
    >
      <path d={`${linePath}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`} fill="currentColor" fillOpacity={0.08} />
      <path d={linePath} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  )
}
