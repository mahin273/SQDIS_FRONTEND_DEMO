import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Trophy,
  Medal,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  ChevronUp,
  ChevronDown,
  Loader2,
  Users,
  User,
  GitCommit,
  GitPullRequest,
  MessageSquare,
  Flame,
  Calendar,
} from 'lucide-react'
import { Card, CardContent, Avatar, Input, Button, Dropdown } from '@/components/ui'
import { cn, getScoreColor } from '@/lib/utils'
import api from '@/services/api'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

interface DeveloperEntry {
  rank: number
  developerId: string
  developerName: string
  developerEmail: string
  avatarUrl: string | null
  dqs: number | null
  dqsTrend: number | null
  commitCount: number
  bugFixCount: number
  featureCount: number
  refactorCount: number
  testCount: number
  docsCount: number
  churn: number
  coverage: number
  reviewsGiven: number
  reviewsReceived: number
  prMergeRate: number
  avgReviewTurnaround: number | null
  streak: number
  teamNames: string[]
}

interface TeamEntry {
  rank: number
  teamId: string
  teamName: string
  memberCount: number
  avgDqs: number | null
  dqsTrend: number | null
  totalCommits: number
  sprintVelocity: number | null
  avgReviewTurnaround: number | null
  technicalDebtReduction: number | null
  goalCompletionRate: number | null
}

type TabType = 'developers' | 'teams'
type SortField = 'dqs' | 'commit_count' | 'bug_fix_count' | 'reviews_given' | 'pr_merge_rate' | 'streak'
type TimePeriod = 'week' | 'month' | 'quarter' | 'all'

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg">
        <Trophy className="h-4 w-4 text-white" />
      </div>
    )
  }
  if (rank === 2) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-300 to-slate-400 shadow">
        <Medal className="h-4 w-4 text-white" />
      </div>
    )
  }
  if (rank === 3) {
    return (
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-600 to-amber-700 shadow">
        <Medal className="h-4 w-4 text-white" />
      </div>
    )
  }
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
      <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{rank}</span>
    </div>
  )
}

function TrendIndicator({ value }: { value: number | null }) {
  if (value === null) return <span className="text-slate-400">-</span>
  return (
    <div className="flex items-center gap-1">
      {value >= 0 ? (
        <TrendingUp className="h-4 w-4 text-green-500" />
      ) : (
        <TrendingDown className="h-4 w-4 text-red-500" />
      )}
      <span className={value >= 0 ? 'text-green-500' : 'text-red-500'}>
        {value >= 0 ? '+' : ''}{value}
      </span>
    </div>
  )
}

export function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState<TabType>('developers')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortField, setSortField] = useState<SortField>('dqs')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('month')
  const [developers, setDevelopers] = useState<DeveloperEntry[]>([])
  const [teams, setTeams] = useState<TeamEntry[]>([])
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        if (activeTab === 'developers') {
          const response = await api.get('/leaderboard', {
            params: { sortBy: sortField, sortOrder, period: timePeriod },
          })
          setDevelopers(response.data.entries || [])
        } else {
          const response = await api.get('/leaderboard/teams', {
            params: { period: timePeriod },
          })
          setTeams(response.data.entries || [])
        }
      } catch (err) {
        console.error('Failed to fetch leaderboard:', err)
        setDevelopers([])
        setTeams([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [activeTab, sortField, sortOrder, timePeriod])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('desc')
    }
  }

  const filteredDevelopers = developers.filter((dev) =>
    dev.developerName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredTeams = teams.filter((team) =>
    team.teamName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const periodLabels: Record<TimePeriod, string> = {
    week: 'This Week',
    month: 'This Month',
    quarter: 'This Quarter',
    all: 'All Time',
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Leaderboard</h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Rankings based on quality metrics and contributions
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants} className="flex gap-2">
        <Button
          variant={activeTab === 'developers' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setActiveTab('developers')}
        >
          <User className="mr-2 h-4 w-4" />
          Developers
        </Button>
        <Button
          variant={activeTab === 'teams' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setActiveTab('teams')}
        >
          <Users className="mr-2 h-4 w-4" />
          Teams
        </Button>
      </motion.div>

      {/* Top 3 Podium */}
      {loading ? (
        <motion.div variants={itemVariants} className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        </motion.div>
      ) : activeTab === 'developers' && developers.length > 0 ? (
        <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-3">
          {developers.slice(0, 3).map((dev, index) => (
            <Link key={dev.developerId} to={`/developers/${dev.developerId}`}>
              <Card
                hover
                className={cn(
                  'relative overflow-hidden transition-transform hover:scale-[1.02]',
                  index === 0 && 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/10 dark:to-amber-900/10',
                  index === 1 && 'border-slate-300 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50',
                  index === 2 && 'border-amber-600 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10'
                )}
              >
                <CardContent className="p-6 text-center">
                  <RankBadge rank={dev.rank} />
                  <Avatar src={dev.avatarUrl || undefined} alt={dev.developerName} size="lg" className="mx-auto mt-4" />
                  <h3 className="mt-3 font-semibold text-slate-900 dark:text-slate-100">{dev.developerName}</h3>
                  {dev.teamNames.length > 0 && (
                    <p className="text-xs text-slate-500">{dev.teamNames.join(', ')}</p>
                  )}
                  <div className="mt-2 flex items-center justify-center gap-1">
                    <span className={cn('text-3xl font-bold', getScoreColor(dev.dqs || 0))}>{dev.dqs ?? '-'}</span>
                    <span className="text-sm text-slate-500">DQS</span>
                  </div>
                  <TrendIndicator value={dev.dqsTrend} />
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div className="flex flex-col items-center">
                      <GitCommit className="h-4 w-4 text-slate-400" />
                      <span className="font-medium">{dev.commitCount}</span>
                      <span className="text-slate-400">Commits</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <MessageSquare className="h-4 w-4 text-slate-400" />
                      <span className="font-medium">{dev.reviewsGiven}</span>
                      <span className="text-slate-400">Reviews</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Flame className="h-4 w-4 text-orange-400" />
                      <span className="font-medium">{dev.streak}</span>
                      <span className="text-slate-400">Streak</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </motion.div>
      ) : activeTab === 'teams' && teams.length > 0 ? (
        <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-3">
          {teams.slice(0, 3).map((team, index) => (
            <Link key={team.teamId} to={`/teams/${team.teamId}`}>
              <Card
                hover
                className={cn(
                  'relative overflow-hidden transition-transform hover:scale-[1.02]',
                  index === 0 && 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/10 dark:to-amber-900/10',
                  index === 1 && 'border-slate-300 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50',
                  index === 2 && 'border-amber-600 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10'
                )}
              >
                <CardContent className="p-6 text-center">
                  <RankBadge rank={team.rank} />
                  <div className="mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                    <Users className="h-8 w-8 text-slate-500" />
                  </div>
                  <h3 className="mt-3 font-semibold text-slate-900 dark:text-slate-100">{team.teamName}</h3>
                  <p className="text-xs text-slate-500">{team.memberCount} members</p>
                  <div className="mt-2 flex items-center justify-center gap-1">
                    <span className={cn('text-3xl font-bold', getScoreColor(team.avgDqs || 0))}>{team.avgDqs ?? '-'}</span>
                    <span className="text-sm text-slate-500">Avg DQS</span>
                  </div>
                  <TrendIndicator value={team.dqsTrend} />
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="flex flex-col items-center">
                      <GitCommit className="h-4 w-4 text-slate-400" />
                      <span className="font-medium">{team.totalCommits}</span>
                      <span className="text-slate-400">Commits</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span className="font-medium">{team.goalCompletionRate ?? '-'}%</span>
                      <span className="text-slate-400">Goals</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </motion.div>
      ) : (
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="py-12 text-center">
              <Trophy className="mx-auto h-12 w-12 text-slate-300" />
              <p className="mt-4 text-slate-500">No leaderboard data available yet</p>
            </CardContent>
          </Card>
        </motion.div>
      )}


      {/* Filters */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
        <div className="flex-1">
          <Input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="h-4 w-4" />}
            className="max-w-sm"
          />
        </div>
        <Dropdown
          trigger={
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              {periodLabels[timePeriod]}
            </Button>
          }
        >
          {Object.entries(periodLabels).map(([key, label]) => (
            <button
              key={key}
              className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
              onClick={() => setTimePeriod(key as TimePeriod)}
            >
              {label}
            </button>
          ))}
        </Dropdown>
      </motion.div>

      {/* Developer Table */}
      {activeTab === 'developers' && !loading && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Rank</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Developer</th>
                      <th className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-slate-500 hover:text-slate-700" onClick={() => handleSort('dqs')}>
                        <div className="flex items-center gap-1">DQS <SortIcon field="dqs" /></div>
                      </th>
                      <th className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-slate-500 hover:text-slate-700" onClick={() => handleSort('commit_count')}>
                        <div className="flex items-center gap-1">Commits <SortIcon field="commit_count" /></div>
                      </th>
                      <th className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-slate-500 hover:text-slate-700" onClick={() => handleSort('reviews_given')}>
                        <div className="flex items-center gap-1">Reviews <SortIcon field="reviews_given" /></div>
                      </th>
                      <th className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-slate-500 hover:text-slate-700" onClick={() => handleSort('pr_merge_rate')}>
                        <div className="flex items-center gap-1">PR Merge <SortIcon field="pr_merge_rate" /></div>
                      </th>
                      <th className="cursor-pointer px-4 py-3 text-left text-sm font-medium text-slate-500 hover:text-slate-700" onClick={() => handleSort('streak')}>
                        <div className="flex items-center gap-1">Streak <SortIcon field="streak" /></div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDevelopers.map((dev, index) => (
                      <motion.tr
                        key={dev.developerId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="border-b border-slate-100 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                      >
                        <td className="px-4 py-3"><RankBadge rank={dev.rank} /></td>
                        <td className="px-4 py-3">
                          <Link to={`/developers/${dev.developerId}`} className="flex items-center gap-3 hover:underline">
                            <Avatar src={dev.avatarUrl || undefined} alt={dev.developerName} size="sm" />
                            <div>
                              <span className="font-medium text-slate-900 dark:text-slate-100">{dev.developerName}</span>
                              {dev.teamNames.length > 0 && (
                                <p className="text-xs text-slate-500">{dev.teamNames.join(', ')}</p>
                              )}
                            </div>
                          </Link>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn('font-bold', getScoreColor(dev.dqs || 0))}>{dev.dqs ?? '-'}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{dev.commitCount}</td>
                        <td className="px-4 py-3">
                          <div className="text-slate-700 dark:text-slate-300">
                            <span className="text-green-600">{dev.reviewsGiven}</span>
                            <span className="text-slate-400"> / </span>
                            <span className="text-blue-600">{dev.reviewsReceived}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{dev.prMergeRate}%</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Flame className={cn('h-4 w-4', dev.streak > 0 ? 'text-orange-500' : 'text-slate-300')} />
                            <span className={dev.streak > 0 ? 'font-medium text-orange-500' : 'text-slate-400'}>{dev.streak}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3"><TrendIndicator value={dev.dqsTrend} /></td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Team Table */}
      {activeTab === 'teams' && !loading && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Rank</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Team</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Members</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Avg DQS</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Commits</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Review Time</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Goals</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-500">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTeams.map((team, index) => (
                      <motion.tr
                        key={team.teamId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="border-b border-slate-100 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                      >
                        <td className="px-4 py-3"><RankBadge rank={team.rank} /></td>
                        <td className="px-4 py-3">
                          <Link to={`/teams/${team.teamId}`} className="flex items-center gap-3 hover:underline">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                              <Users className="h-4 w-4 text-slate-500" />
                            </div>
                            <span className="font-medium text-slate-900 dark:text-slate-100">{team.teamName}</span>
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{team.memberCount}</td>
                        <td className="px-4 py-3">
                          <span className={cn('font-bold', getScoreColor(team.avgDqs || 0))}>{team.avgDqs ?? '-'}</span>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{team.totalCommits}</td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                          {team.avgReviewTurnaround ? `${team.avgReviewTurnaround}h` : '-'}
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                          {team.goalCompletionRate !== null ? `${team.goalCompletionRate}%` : '-'}
                        </td>
                        <td className="px-4 py-3"><TrendIndicator value={team.dqsTrend} /></td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}
