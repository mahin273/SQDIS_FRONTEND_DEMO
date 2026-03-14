import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Tooltip } from '@/components/ui'

interface HeatmapCell {
  x: string
  y: string
  value: number
  label?: string
}

interface HeatmapChartProps {
  data: HeatmapCell[]
  xLabels: string[]
  yLabels: string[]
  height?: number
  colorScale?: 'green' | 'blue' | 'red' | 'purple'
  valueFormatter?: (value: number) => string
}

const colorScales = {
  green: [
    'bg-green-50 dark:bg-green-950',
    'bg-green-100 dark:bg-green-900',
    'bg-green-200 dark:bg-green-800',
    'bg-green-300 dark:bg-green-700',
    'bg-green-400 dark:bg-green-600',
    'bg-green-500 dark:bg-green-500',
  ],
  blue: [
    'bg-blue-50 dark:bg-blue-950',
    'bg-blue-100 dark:bg-blue-900',
    'bg-blue-200 dark:bg-blue-800',
    'bg-blue-300 dark:bg-blue-700',
    'bg-blue-400 dark:bg-blue-600',
    'bg-blue-500 dark:bg-blue-500',
  ],
  red: [
    'bg-red-50 dark:bg-red-950',
    'bg-red-100 dark:bg-red-900',
    'bg-red-200 dark:bg-red-800',
    'bg-red-300 dark:bg-red-700',
    'bg-red-400 dark:bg-red-600',
    'bg-red-500 dark:bg-red-500',
  ],
  purple: [
    'bg-purple-50 dark:bg-purple-950',
    'bg-purple-100 dark:bg-purple-900',
    'bg-purple-200 dark:bg-purple-800',
    'bg-purple-300 dark:bg-purple-700',
    'bg-purple-400 dark:bg-purple-600',
    'bg-purple-500 dark:bg-purple-500',
  ],
}

export function HeatmapChart({
  data,
  xLabels,
  yLabels,
  height = 200,
  colorScale = 'green',
  valueFormatter = (v) => v.toString(),
}: HeatmapChartProps) {
  const { maxValue, dataMap } = useMemo(() => {
    const max = Math.max(...data.map((d) => d.value), 1)
    const map = new Map<string, HeatmapCell>()
    data.forEach((d) => map.set(`${d.x}-${d.y}`, d))
    return { maxValue: max, dataMap: map }
  }, [data])

  const getColorClass = (value: number) => {
    const scale = colorScales[colorScale]
    const index = Math.min(Math.floor((value / maxValue) * (scale.length - 1)), scale.length - 1)
    return scale[index]
  }

  const cellSize = Math.min(40, (height - 40) / yLabels.length)

  return (
    <div className="overflow-x-auto">
      <div className="inline-block">
        {/* X-axis labels */}
        <div className="flex" style={{ marginLeft: 80 }}>
          {xLabels.map((label) => (
            <div
              key={label}
              className="text-center text-xs text-slate-500 dark:text-slate-400"
              style={{ width: cellSize, minWidth: cellSize }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="flex flex-col gap-1">
          {yLabels.map((yLabel, yIndex) => (
            <div key={yLabel} className="flex items-center gap-1">
              {/* Y-axis label */}
              <div
                className="w-20 truncate text-right text-xs text-slate-500 dark:text-slate-400"
                title={yLabel}
              >
                {yLabel}
              </div>

              {/* Cells */}
              {xLabels.map((xLabel, xIndex) => {
                const cell = dataMap.get(`${xLabel}-${yLabel}`)
                const value = cell?.value ?? 0

                return (
                  <Tooltip
                    key={`${xLabel}-${yLabel}`}
                    content={
                      <div className="text-sm">
                        <p className="font-medium">{cell?.label || `${xLabel}, ${yLabel}`}</p>
                        <p className="text-slate-400">Value: {valueFormatter(value)}</p>
                      </div>
                    }
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (yIndex * xLabels.length + xIndex) * 0.01 }}
                      className={cn(
                        'cursor-pointer rounded-sm transition-transform hover:scale-110',
                        getColorClass(value)
                      )}
                      style={{
                        width: cellSize - 2,
                        height: cellSize - 2,
                        minWidth: cellSize - 2,
                      }}
                    />
                  </Tooltip>
                )
              })}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-end gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">Less</span>
          {colorScales[colorScale].map((color, i) => (
            <div
              key={i}
              className={cn('h-3 w-3 rounded-sm', color)}
            />
          ))}
          <span className="text-xs text-slate-500 dark:text-slate-400">More</span>
        </div>
      </div>
    </div>
  )
}
