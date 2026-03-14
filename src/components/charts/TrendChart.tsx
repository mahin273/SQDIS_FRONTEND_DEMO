import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'

interface DataPoint {
  date: string
  value: number
  label?: string
}

interface TrendChartProps {
  data: DataPoint[]
  height?: number
  showGrid?: boolean
  showArea?: boolean
  color?: 'blue' | 'green' | 'purple' | 'amber'
  valueFormatter?: (value: number) => string
}

const colorConfig = {
  blue: { stroke: '#3b82f6', fill: 'rgba(59, 130, 246, 0.1)' },
  green: { stroke: '#22c55e', fill: 'rgba(34, 197, 94, 0.1)' },
  purple: { stroke: '#a855f7', fill: 'rgba(168, 85, 247, 0.1)' },
  amber: { stroke: '#f59e0b', fill: 'rgba(245, 158, 11, 0.1)' },
}

export function TrendChart({
  data,
  height = 200,
  showGrid = true,
  showArea = true,
  color = 'blue',
  valueFormatter = (v) => v.toString(),
}: TrendChartProps) {
  const colors = colorConfig[color]

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            {label}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Value: <span className="font-semibold">{valueFormatter(payload[0].value)}</span>
          </p>
        </div>
      )
    }
    return null
  }

  const ChartComponent = showArea ? AreaChart : LineChart

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ChartComponent data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        {showGrid && (
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-700"
          />
        )}
        <XAxis
          dataKey="date"
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          className="text-slate-500"
        />
        <YAxis
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          className="text-slate-500"
          tickFormatter={valueFormatter}
        />
        <Tooltip content={<CustomTooltip />} />
        {showArea ? (
          <Area
            type="monotone"
            dataKey="value"
            stroke={colors.stroke}
            fill={colors.fill}
            strokeWidth={2}
          />
        ) : (
          <Line
            type="monotone"
            dataKey="value"
            stroke={colors.stroke}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: colors.stroke }}
          />
        )}
      </ChartComponent>
    </ResponsiveContainer>
  )
}
