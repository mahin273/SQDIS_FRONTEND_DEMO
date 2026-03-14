import type { AxiosInstance } from 'axios'
import { MockAdapter } from './mockAdapter'
import { registerHandlers } from './handlers'

export function setupMocks(api: AxiosInstance) {
    if (import.meta.env.PROD && !import.meta.env.VITE_ENABLE_MOCKS) {
        return
    }

    console.log('[MockData] Initializing mock adapter...')
    const mock = new MockAdapter(api, 800) // 800ms delay to simulate network
    registerHandlers(mock)
    console.log('[MockData] Mocks initialized')
}
