import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

interface CommitData {
  date: string
  feature: number
  bugfix: number
  refactor: number
  docs: number
  other: number
}

interface CommitChartProps {
  data: CommitData[]
  height?: number
  stacked?: boolean
}

const COLORS = {
  feature: '#22c55e',
  bugfix: '#f59e0b',
  refactor: '#3b82f6',
  docs: '#a855f7',
  other: '#64748b',
}

const LABELS = {
  feature: 'Feature',
  bugfix: 'Bug Fix',
  refactor: 'Refactor',
  docs: 'Documentation',
  other: 'Other',
}

export function CommitChart({ data, height = 250, stacked = true }: CommitChartProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, entry: any) => sum + entry.value, 0)
      return (
        <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <p className="mb-2 text-sm font-medium text-slate-900 dark:text-slate-100">
            {label}
          </p>
          {payload.map((entry: any) => (
            <div key={entry.dataKey} className="flex items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-sm"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-slate-600 dark:text-slate-400">
                  {LABELS[entry.dataKey as keyof typeof LABELS]}
                </span>
              </div>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {entry.value}
              </span>
            </div>
          ))}
          <div className="mt-2 border-t border-slate-200 pt-2 dark:border-slate-700">
            <div className="flex items-center justify-between text-sm font-medium">
              <span className="text-slate-600 dark:text-slate-400">Total</span>
              <span className="text-slate-900 dark:text-slate-100">{total}</span>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="currentColor"
          className="text-slate-200 dark:text-slate-700"
        />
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
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 12 }}
          formatter={(value) => LABELS[value as keyof typeof LABELS]}
        />
        <Bar
          dataKey="feature"
          stackId={stacked ? 'stack' : undefined}
          fill={COLORS.feature}
          radius={stacked ? [0, 0, 0, 0] : [4, 4, 0, 0]}
        />
        <Bar
          dataKey="bugfix"
          stackId={stacked ? 'stack' : undefined}
          fill={COLORS.bugfix}
          radius={stacked ? [0, 0, 0, 0] : [4, 4, 0, 0]}
        />
        <Bar
          dataKey="refactor"
          stackId={stacked ? 'stack' : undefined}
          fill={COLORS.refactor}
          radius={stacked ? [0, 0, 0, 0] : [4, 4, 0, 0]}
        />
        <Bar
          dataKey="docs"
          stackId={stacked ? 'stack' : undefined}
          fill={COLORS.docs}
          radius={stacked ? [0, 0, 0, 0] : [4, 4, 0, 0]}
        />
        <Bar
          dataKey="other"
          stackId={stacked ? 'stack' : undefined}
          fill={COLORS.other}
          radius={stacked ? [4, 4, 0, 0] : [4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
