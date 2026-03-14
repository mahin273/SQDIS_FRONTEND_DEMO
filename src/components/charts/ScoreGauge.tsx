import { motion } from 'framer-motion'
import { cn, getScoreColor, getScoreLabel } from '@/lib/utils'

interface ScoreGaugeProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  animated?: boolean
}

const sizeConfig = {
  sm: { svgSize: 80, radius: 28, strokeWidth: 6, fontSize: 'text-xl' },
  md: { svgSize: 128, radius: 45, strokeWidth: 10, fontSize: 'text-3xl' },
  lg: { svgSize: 180, radius: 65, strokeWidth: 14, fontSize: 'text-4xl' },
}

export function ScoreGauge({ score, size = 'md', showLabel = true, animated = true }: ScoreGaugeProps) {
  const config = sizeConfig[size]
  const circumference = 2 * Math.PI * config.radius
  const strokeDashoffset = circumference - (score / 100) * circumference
  const center = config.svgSize / 2

  return (
    <div className="relative flex items-center justify-center">
      <svg
        className="-rotate-90 transform"
        width={config.svgSize}
        height={config.svgSize}
      >
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={config.radius}
          stroke="currentColor"
          strokeWidth={config.strokeWidth}
          fill="none"
          className="text-slate-200 dark:text-slate-700"
        />
        {/* Progress circle */}
        <motion.circle
          cx={center}
          cy={center}
          r={config.radius}
          stroke="currentColor"
          strokeWidth={config.strokeWidth}
          fill="none"
          strokeLinecap="round"
          className={getScoreColor(score)}
          initial={animated ? { strokeDashoffset: circumference } : { strokeDashoffset }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <motion.span
          className={cn(config.fontSize, 'font-bold', getScoreColor(score))}
          initial={animated ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: animated ? 0.5 : 0 }}
        >
          {score}
        </motion.span>
        {showLabel && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {getScoreLabel(score)}
          </span>
        )}
      </div>
    </div>
  )
}
