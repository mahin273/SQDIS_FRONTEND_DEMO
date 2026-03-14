import { api } from './api'

export interface GeneratedReport {
    id: string
    name: string
    type: 'DEVELOPER_METRICS' | 'TEAM_METRICS' | 'PROJECT_METRICS' | 'SPRINT_REPORT' | 'COVERAGE_REPORT'
    format: 'PDF' | 'CSV'
    status: 'PENDING' | 'GENERATING' | 'COMPLETED' | 'FAILED'
    repositoryId?: string
    dateRangeStart: string
    dateRangeEnd: string
    fileSize?: number
    downloadUrl?: string
    errorMessage?: string
    createdAt: string
    completedAt?: string
}

export const reportsService = {
    async getAll() {
        const response = await api.get('/reports')
        return response.data
    },

    async create(data: Omit<GeneratedReport, 'id' | 'status' | 'createdAt'>) {
        const response = await api.post('/reports', data)
        return response.data
    },

    async delete(id: string) {
        const response = await api.delete(`/reports/${id}`)
        return response.data
    },

    async retry(id: string) {
        const response = await api.post(`/reports/${id}/retry`)
        return response.data
    }
}
