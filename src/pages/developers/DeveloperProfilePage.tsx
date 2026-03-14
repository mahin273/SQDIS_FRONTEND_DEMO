import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Mail,
  Calendar,
  GitCommit,
  GitPullRequest,
  Bug,
  TrendingUp,
  TrendingDown,
  ArrowLeft,
  User,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Badge, Progress, Avatar } from '@/components/ui'
import { ScoreGauge, TrendChart, CommitChart } from '@/components/charts'
import { cn } from '@/lib/utils'
import { developersService } from '@/services'

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

interface Developer {
  id: string
  name: string
  email: string
  avatarUrl?: string
  role: string
  joinedAt: string
  dqs: number
  dqsTrend: number
  totalCommits: number
  bugsFixes: number
  reviewsCompleted: number
  teams: { id: string; name: string; role: string }[]
}

interface ShapExplanation {
  feature: string
  value: number
  contribution: number
}

interface ScoreHistory {
  date: string
  value: number
}

interface CommitHistory {
  date: string
  feature: number
  bugfix: number
  refactor: number
  docs: number
  other: number
}

interface RecentCommit {
  id: string
  sha: string
  message: string
  classification: string
  date: string
}

interface ReviewStats {
  totalReviews: number
  avgTurnaround: string
  approvalRate: number
  commentsPerReview: number
}

function CommitTypeBadge({ type }: { type: string }) {
  const variants: Record<string, 'success' | 'warning' | 'default' | 'secondary'> = {
    FEATURE: 'success',
    BUGFIX: 'warning',
    REFACTOR: 'default',
    DOCUMENTATION: 'secondary',
  }
  return <Badge variant={variants[type] || 'secondary'}>{type}</Badge>
}

export function DeveloperProfilePage() {
  const { id } = useParams<{ id: string }>()
  const [developer, setDeveloper] = useState<Developer | null>(null)
  const [shapExplanation, setShapExplanation] = useState<ShapExplanation[]>([])
  const [scoreHistory, setScoreHistory] = useState<ScoreHistory[]>([])
  const [commitHistory, setCommitHistory] = useState<CommitHistory[]>([])
  const [recentCommits, setRecentCommits] = useState<RecentCommit[]>([])
  const [reviewStats, setReviewStats] = useState<ReviewStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    const fetchDeveloperData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        // Fetch developer profile
        const profileData = await developersService.getById(id)
        setDeveloper(profileData.developer || profileData)
        
        // Set SHAP explanation if available
        if (profileData.shapExplanation) {
          setShapExplanation(profileData.shapExplanation)
        }
        
        // Set review stats if available
        if (profileData.reviewStats) {
          setReviewStats(profileData.reviewStats)
        }

        // Fetch score history
        try {
          const historyData = await developersService.getScoreHistory(id, 42)
          if (historyData && Array.isArray(historyData)) {
            setScoreHistory(historyData.map((item: any, index: number) => ({
              date: item.date || `Week ${index + 1}`,
              value: item.score || item.value || 0,
            })))
          }
        } catch {
          // Score history not available
        }

        // Fetch commit history
        try {
          const commitsData = await developersService.getCommitHistory(id, 7)
          if (commitsData && Array.isArray(commitsData)) {
            setCommitHistory(commitsData)
          }
        } catch {
          // Commit history not available
        }

        // Fetch recent commits
        try {
          const recentData = await developersService.getRecentCommits(id, 10)
          if (recentData && Array.isArray(recentData)) {
            setRecentCommits(recentData.map((commit: any) => ({
              id: commit.id,
              sha: commit.sha?.substring(0, 7) || commit.id.substring(0, 7),
              message: commit.message,
              classification: commit.classification || 'OTHER',
              date: formatRelativeTime(commit.createdAt || commit.date),
            })))
          }
        } catch {
          // Recent commits not available
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load developer profile')
      } finally {
        setIsLoading(false)
      }
    }

    fetchDeveloperData()
  }, [id])

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    )
  }

  if (error || !developer) {
    return (
      <div className="space-y-6">
        <Link
          to="/developers"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Developers
        </Link>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <User className="h-12 w-12 text-slate-300 dark:text-slate-600" />
            <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-slate-100">
              {error || 'Developer not found'}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              The developer profile could not be loaded
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Back button */}
      <motion.div variants={itemVariants}>
        <Link
          to="/developers"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Developers
        </Link>
      </motion.div>

      {/* Profile Header */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <Avatar
                src={developer.avatarUrl || undefined}
                alt={developer.name}
                size="xl"
              />
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {developer.name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {developer.email}
                  </span>
                  {developer.joinedAt && (
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Joined {new Date(developer.joinedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
                {developer.teams && developer.teams.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {developer.teams.map((team) => (
                      <Badge key={team.id} variant="secondary">
                        {team.name} ({team.role})
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-6">
                <ScoreGauge score={developer.dqs || 0} size="md" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card hover>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
                <GitCommit className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Total Commits</p>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {developer.totalCommits || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hover>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-900/30">
                <Bug className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Bugs Fixed</p>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {developer.bugsFixes || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hover>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900/30">
                <GitPullRequest className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Reviews</p>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {developer.reviewsCompleted || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hover>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900/30">
                {(developer.dqsTrend || 0) >= 0 ? (
                  <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">DQS Trend</p>
                <p className={cn(
                  'text-xl font-bold',
                  (developer.dqsTrend || 0) >= 0 ? 'text-green-600' : 'text-red-600'
                )}>
                  {(developer.dqsTrend || 0) >= 0 ? '+' : ''}{developer.dqsTrend || 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* SHAP Explanation */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>DQS Score Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              {shapExplanation.length === 0 ? (
                <p className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
                  Score breakdown not available
                </p>
              ) : (
                <div className="space-y-4">
                  {shapExplanation.map((item) => (
                    <div key={item.feature}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="text-slate-700 dark:text-slate-300">{item.feature}</span>
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {item.value}%
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={item.value}
                          variant={item.value >= 80 ? 'success' : item.value >= 60 ? 'default' : 'warning'}
                          size="sm"
                          className="flex-1"
                        />
                        <span className="w-12 text-right text-xs text-slate-500">
                          +{item.contribution}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Review Stats */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Review Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              {!reviewStats ? (
                <p className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
                  Review statistics not available
                </p>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">Total Reviews</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {reviewStats.totalReviews}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">Avg Turnaround</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {reviewStats.avgTurnaround}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">Approval Rate</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {reviewStats.approvalRate}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">Comments/Review</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {reviewStats.commentsPerReview}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Score History Chart */}
      {scoreHistory.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>DQS Score History</CardTitle>
            </CardHeader>
            <CardContent>
              <TrendChart data={scoreHistory} height={250} color="blue" />
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Commit History */}
      {commitHistory.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Commit Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <CommitChart data={commitHistory} height={250} />
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Recent Commits */}
      {recentCommits.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Recent Commits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentCommits.map((commit) => (
                  <div
                    key={commit.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-slate-700"
                  >
                    <div className="flex items-center gap-3">
                      <code className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {commit.sha}
                      </code>
                      <span className="text-sm text-slate-900 dark:text-slate-100">
                        {commit.message}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CommitTypeBadge type={commit.classification} />
                      <span className="text-xs text-slate-500">{commit.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 60) return `${diffMins} minutes ago`
  if (diffHours < 24) return `${diffHours} hours ago`
  if (diffDays === 1) return '1 day ago'
  return `${diffDays} days ago`
}
