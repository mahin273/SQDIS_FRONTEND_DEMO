import { useState, useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  UserPlus,
  Search,
  Filter,
  Users,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Award,
  Target,
  GitCommit,
  Bug,
  Code,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  User,
  Loader2,
} from 'lucide-react'
import { Card, CardContent, Input, Button, Dropdown, Modal, Progress, Avatar } from '@/components/ui'
import { cn, getScoreColor } from '@/lib/utils'
import { onboardingService, teamsService } from '@/services'
import type { OnboardingDeveloper } from '@/services/onboarding.service'

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

type OnboardingStatus = 'IN_PROGRESS' | 'COMPLETED' | 'AT_RISK'
type MilestoneType = 'FIRST_COMMIT' | 'FIRST_BUGFIX' | 'FIRST_FEATURE' | 'FIRST_REVIEW'

interface Milestone {
  id: string
  type: MilestoneType
  achievedAt: string | null
  description: string
}

interface ChecklistItem {
  id: string
  title: string
  description: string
  isCompleted: boolean
  completedAt: string | null
}


// Helper functions
function getStatusColor(status: OnboardingStatus) {
  switch (status) {
    case 'IN_PROGRESS':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    case 'COMPLETED':
      return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    case 'AT_RISK':
      return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  }
}

function getStatusIcon(status: OnboardingStatus) {
  switch (status) {
    case 'IN_PROGRESS':
      return <Clock className="h-4 w-4" />
    case 'COMPLETED':
      return <CheckCircle2 className="h-4 w-4" />
    case 'AT_RISK':
      return <AlertTriangle className="h-4 w-4" />
  }
}

function getMilestoneIcon(type: string) {
  switch (type) {
    case 'FIRST_COMMIT':
      return <GitCommit className="h-4 w-4" />
    case 'FIRST_BUGFIX':
      return <Bug className="h-4 w-4" />
    case 'FIRST_FEATURE':
      return <Code className="h-4 w-4" />
    case 'FIRST_REVIEW':
      return <MessageSquare className="h-4 w-4" />
    default:
      return <Award className="h-4 w-4" />
  }
}

function getMilestoneLabel(type: string) {
  switch (type) {
    case 'FIRST_COMMIT':
      return 'First Commit'
    case 'FIRST_BUGFIX':
      return 'First Bugfix'
    case 'FIRST_FEATURE':
      return 'First Feature'
    case 'FIRST_REVIEW':
      return 'First Review'
    default:
      return type
  }
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}


// Milestone Badge Component
function MilestoneBadge({ milestone }: { milestone: Milestone }) {
  const isAchieved = milestone.achievedAt !== null
  
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all',
        isAchieved
          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
      )}
    >
      {getMilestoneIcon(milestone.type)}
      <span>{getMilestoneLabel(milestone.type)}</span>
      {isAchieved && <CheckCircle2 className="h-3 w-3" />}
    </div>
  )
}

// Checklist Item Component
function ChecklistItemRow({ item }: { item: ChecklistItem }) {
  return (
    <div className="flex items-start gap-3 py-2">
      <div
        className={cn(
          'mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all',
          item.isCompleted
            ? 'border-green-500 bg-green-500 text-white'
            : 'border-slate-300 dark:border-slate-600'
        )}
      >
        {item.isCompleted && <CheckCircle2 className="h-3 w-3" />}
      </div>
      <div className="flex-1">
        <p
          className={cn(
            'text-sm font-medium',
            item.isCompleted
              ? 'text-slate-500 line-through dark:text-slate-400'
              : 'text-slate-900 dark:text-slate-100'
          )}
        >
          {item.title}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {item.description}
        </p>
        {item.completedAt && (
          <p className="mt-1 text-xs text-green-600 dark:text-green-400">
            Completed {formatDate(item.completedAt)}
          </p>
        )}
      </div>
    </div>
  )
}


// Onboarding Developer Card Component
function OnboardingDeveloperCard({
  developer,
  onAssignMentor,
}: {
  developer: OnboardingDeveloper
  onAssignMentor: (developerId: string) => void
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  const milestones = developer.milestones || []
  const checklist = developer.checklist || []
  const completedMilestones = milestones.filter(m => m.achievedAt !== null).length
  const completedChecklist = checklist.filter(c => c.isCompleted).length

  return (
    <Card className={cn(
      'transition-all',
      developer.status === 'AT_RISK' && 'border-red-200 dark:border-red-800'
    )}>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar
              src={developer.user.avatarUrl}
              alt={developer.user.name}
              fallback={developer.user.name.charAt(0)}
              size="lg"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                  {developer.user.name}
                </h3>
                <span className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
                  getStatusColor(developer.status)
                )}>
                  {getStatusIcon(developer.status)}
                  {developer.status === 'IN_PROGRESS' ? 'In Progress' : developer.status === 'AT_RISK' ? 'At Risk' : 'Completed'}
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {developer.team?.name || 'No team'} • Started {formatDate(developer.startDate)}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Onboarding Progress
            </span>
            <span className="text-slate-600 dark:text-slate-400">
              {developer.daysRemaining > 0 ? `${developer.daysRemaining} days remaining` : 'Completed'}
            </span>
          </div>
          <div className="mt-2">
            <Progress
              value={developer.progress}
              className={cn(
                'h-2',
                developer.status === 'AT_RISK' && '[&>div]:bg-red-500'
              )}
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-xl font-bold text-slate-700 dark:text-slate-300">
              {completedMilestones}/{milestones.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Milestones</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-slate-700 dark:text-slate-300">
              {completedChecklist}/{checklist.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Checklist</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-slate-700 dark:text-slate-300">
              {developer.commitCount || 0}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Commits</div>
          </div>
          <div className="text-center">
            <div className={cn('text-xl font-bold', getScoreColor(developer.avgDqs || 0))}>
              {developer.avgDqs || 0}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Avg DQS</div>
          </div>
        </div>

        {/* Mentor Section */}
        <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-slate-400" />
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Mentor</p>
              {developer.mentor ? (
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {developer.mentor.name}
                </p>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">Not assigned</p>
              )}
            </div>
          </div>
          {!developer.mentor && developer.status !== 'COMPLETED' && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAssignMentor(developer.id)}
            >
              Assign Mentor
            </Button>
          )}
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-4 border-t border-slate-100 pt-4 dark:border-slate-800"
          >
            {/* Milestones */}
            <div>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Award className="h-4 w-4" />
                Milestones
              </h4>
              {milestones.length === 0 ? (
                <p className="text-sm text-slate-500">No milestones defined</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {milestones.map((milestone) => (
                    <MilestoneBadge key={milestone.id} milestone={milestone as Milestone} />
                  ))}
                </div>
              )}
            </div>

            {/* Checklist */}
            <div>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Target className="h-4 w-4" />
                Checklist ({completedChecklist}/{checklist.length})
              </h4>
              {checklist.length === 0 ? (
                <p className="text-sm text-slate-500">No checklist items</p>
              ) : (
                <div className="space-y-1">
                  {checklist.map((item) => (
                    <ChecklistItemRow key={item.id} item={item as ChecklistItem} />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}


// Summary Stats Card
function SummaryStatsCard({
  stats,
}: {
  stats: { inProgress: number; atRisk: number; completed: number; withoutMentor: number }
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.inProgress}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">In Progress</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
              <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.atRisk}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">At Risk</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.completed}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Completed</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <User className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.withoutMentor}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Need Mentor</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


// Main OnboardingPage Component
export function OnboardingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<OnboardingStatus | 'ALL'>('ALL')
  const [teamFilter, setTeamFilter] = useState<string>('ALL')
  const [loading, setLoading] = useState(true)
  const [developers, setDevelopers] = useState<OnboardingDeveloper[]>([])
  const [teams, setTeams] = useState<{ id: string; name: string }[]>([])
  const [stats, setStats] = useState({ inProgress: 0, atRisk: 0, completed: 0, withoutMentor: 0 })
  const [assignMentorModal, setAssignMentorModal] = useState<{
    isOpen: boolean
    developerId: string | null
    developerName: string
  }>({ isOpen: false, developerId: null, developerName: '' })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [developersData, teamsData, statsData] = await Promise.all([
        onboardingService.getAll().catch(() => []),
        teamsService.getAll().catch(() => ({ data: [] })),
        onboardingService.getStats().catch(() => ({ inProgress: 0, atRisk: 0, completed: 0, withoutMentor: 0 })),
      ])
      
      setDevelopers(Array.isArray(developersData) ? developersData : developersData.data || [])
      const teamsArr = Array.isArray(teamsData) ? teamsData : teamsData.data || []
      setTeams(teamsArr.map((t: any) => ({ id: t.id, name: t.name })))
      setStats(statsData)
    } catch (err) {
      console.error('Failed to fetch onboarding data:', err)
    } finally {
      setLoading(false)
    }
  }

  // Filter developers
  const filteredDevelopers = useMemo(() => {
    return developers.filter((dev) => {
      const matchesSearch =
        dev.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dev.user.email.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === 'ALL' || dev.status === statusFilter
      const matchesTeam = teamFilter === 'ALL' || dev.team?.id === teamFilter
      return matchesSearch && matchesStatus && matchesTeam
    })
  }, [developers, searchQuery, statusFilter, teamFilter])

  const handleOpenAssignMentor = (developerId: string) => {
    const developer = developers.find(d => d.id === developerId)
    if (developer) {
      setAssignMentorModal({
        isOpen: true,
        developerId,
        developerName: developer.user.name,
      })
    }
  }

  const handleAssignMentor = async (mentorId: string) => {
    if (!assignMentorModal.developerId) return
    try {
      await onboardingService.assignMentor(assignMentorModal.developerId, mentorId)
      fetchData()
      setAssignMentorModal({ isOpen: false, developerId: null, developerName: '' })
    } catch (err) {
      console.error('Failed to assign mentor:', err)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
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
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Developer Onboarding
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Track and manage new developer onboarding progress
          </p>
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div variants={itemVariants}>
        <SummaryStatsCard stats={stats} />
      </motion.div>

      {/* Filters */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Search developers..."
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
              Status: {statusFilter === 'ALL' ? 'All' : statusFilter.replace('_', ' ')}
            </Button>
          }
        >
          <button
            className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
            onClick={() => setStatusFilter('ALL')}
          >
            All Statuses
          </button>
          <button
            className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
            onClick={() => setStatusFilter('IN_PROGRESS')}
          >
            In Progress
          </button>
          <button
            className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
            onClick={() => setStatusFilter('AT_RISK')}
          >
            At Risk
          </button>
          <button
            className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
            onClick={() => setStatusFilter('COMPLETED')}
          >
            Completed
          </button>
        </Dropdown>

        <Dropdown
          trigger={
            <Button variant="outline" size="sm">
              <Users className="mr-2 h-4 w-4" />
              Team: {teamFilter === 'ALL' ? 'All' : teams.find(t => t.id === teamFilter)?.name || 'Unknown'}
            </Button>
          }
        >
          <button
            className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
            onClick={() => setTeamFilter('ALL')}
          >
            All Teams
          </button>
          {teams.map((team) => (
            <button
              key={team.id}
              className="block w-full px-4 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700"
              onClick={() => setTeamFilter(team.id)}
            >
              {team.name}
            </button>
          ))}
        </Dropdown>
      </motion.div>

      {/* Developer Cards */}
      <motion.div variants={itemVariants} className="space-y-4">
        {filteredDevelopers.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <UserPlus className="h-12 w-12 text-slate-300 dark:text-slate-600" />
              <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-slate-100">
                No onboarding developers
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {developers.length === 0 ? 'No developers are currently being onboarded' : 'Try adjusting your filters'}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredDevelopers.map((developer) => (
            <OnboardingDeveloperCard
              key={developer.id}
              developer={developer}
              onAssignMentor={handleOpenAssignMentor}
            />
          ))
        )}
      </motion.div>

      {/* Assign Mentor Modal */}
      <Modal
        isOpen={assignMentorModal.isOpen}
        onClose={() => setAssignMentorModal({ isOpen: false, developerId: null, developerName: '' })}
        title="Assign Mentor"
        description={`Select a mentor for ${assignMentorModal.developerName}`}
        size="md"
      >
        <div className="py-4 text-center text-sm text-slate-500">
          Mentor assignment feature requires team members to be available.
        </div>
        <div className="flex justify-end">
          <Button
            variant="outline"
            onClick={() => setAssignMentorModal({ isOpen: false, developerId: null, developerName: '' })}
          >
            Close
          </Button>
        </div>
      </Modal>
    </motion.div>
  )
}
