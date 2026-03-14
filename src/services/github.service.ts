import { api } from './api'

export interface GitHubConnectionStatus {
  isConnected: boolean
  scopes: string[]
  connectedAt: string | null
  enabledRepositoriesCount: number
}

export interface GitHubConnection {
  id: string
  organizationId: string
  scopes: string[]
  connectedAt: string
}

export interface Repository {
  id: string
  githubId: number
  name: string
  fullName: string
  isEnabled: boolean
  lastSyncAt: string | null
}

export interface ValidatePATResult {
  valid: boolean
  scopes: string[]
}

export const githubService = {
  async getStatus(): Promise<GitHubConnectionStatus> {
    const response = await api.get('/github/status')
    return response.data
  },

  async validatePAT(pat: string): Promise<ValidatePATResult> {
    const response = await api.post('/github/validate', { pat })
    return response.data
  },

  async connect(pat: string): Promise<GitHubConnection> {
    const response = await api.post('/github/connect', { pat })
    return response.data
  },

  async disconnect(): Promise<void> {
    await api.delete('/github/disconnect')
  },

  async getRepositories(): Promise<Repository[]> {
    const response = await api.get('/github/repositories')
    return response.data
  },

  async enableRepository(repoId: string, data: { githubId: number; name: string; fullName: string }): Promise<Repository> {
    const response = await api.post(`/github/repositories/${repoId}/enable`, data)
    return response.data
  },

  async disableRepository(repoId: string): Promise<void> {
    await api.delete(`/github/repositories/${repoId}/disable`)
  },

  async triggerBackfill(repoId: string, days?: number): Promise<{ commitsQueued: number; startDate: string; endDate: string }> {
    const response = await api.post(`/github/repositories/${repoId}/backfill`, null, {
      params: days ? { days } : undefined
    })
    return response.data
  },

  async getBackfillStatus(repoId: string): Promise<{ status: string; progress?: number }> {
    const response = await api.get(`/github/repositories/${repoId}/backfill/status`)
    return response.data
  },
}
