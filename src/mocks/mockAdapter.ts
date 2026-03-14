import type { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import axios from 'axios'

export type MockHandler = (config: InternalAxiosRequestConfig) => [number, any] | Promise<[number, any]>

interface HandlerDefinition {
    method: string
    matcher: string | RegExp
    handler: MockHandler
}

export class MockAdapter {
    private axiosInstance: AxiosInstance
    private originalAdapter: any
    private handlers: HandlerDefinition[] = []
    private delayMs: number

    constructor(axiosInstance: AxiosInstance, delayMs = 500) {
        this.axiosInstance = axiosInstance
        this.originalAdapter = axiosInstance.defaults.adapter
        this.delayMs = delayMs
        this.init()
    }

    private init() {
        this.axiosInstance.defaults.adapter = async (config) => {
            const method = config.method?.toLowerCase() || 'get'
            const url = config.url || ''
            const fullUrl = config.baseURL ? (config.baseURL + url).replace('//', '/') : url

            console.debug(`[MockAdapter] Intercepting ${method.toUpperCase()} ${url} (Full: ${fullUrl})`)

            const matchedDef = this.handlers.find(def => {
                if (def.method !== method) return false

                if (def.matcher instanceof RegExp) {
                    const match = def.matcher.test(url) || def.matcher.test(fullUrl)
                    if (match) console.debug(`[MockAdapter] Match (RegExp): ${def.matcher} against ${url}`)
                    return match
                } else {
                    // String matching: exact or includes or endsWith
                    const m = def.matcher
                    const match = url === m || fullUrl === m || url.endsWith(m) || fullUrl.endsWith(m) || url.includes(m)
                    if (match) console.debug(`[MockAdapter] Match (String): ${m} against ${url}`)
                    return match
                }
            })

            if (matchedDef) {
                console.debug(`[MockAdapter] Executing handler for ${method.toUpperCase()} ${url}`)
                const handler = matchedDef.handler

                // Simulate network delay
                if (this.delayMs > 0) {
                    await new Promise(resolve => setTimeout(resolve, this.delayMs))
                }

                try {
                    const [status, data] = await handler(config as InternalAxiosRequestConfig)

                    const response: AxiosResponse = {
                        data,
                        status,
                        statusText: status === 200 ? 'OK' : 'Error',
                        headers: {},
                        config: config as InternalAxiosRequestConfig,
                        request: {}
                    }
                    return response
                } catch (error) {
                    console.error('[MockAdapter] Handler error:', error)
                    return Promise.reject(error)
                }
            }

            // Pass through if no mock found
            console.warn(`[MockAdapter] No mock found for ${method.toUpperCase()} ${url} (Full: ${fullUrl}). logic bypassed.`)

            if (typeof this.originalAdapter === 'function') {
                return this.originalAdapter(config)
            }

            try {
                const response = await axios.request({
                    ...config,
                    adapter: undefined
                })
                return response
            } catch (error) {
                return Promise.reject(error)
            }
        }
    }

    public onGet(url: string | RegExp) {
        return {
            reply: (statusOrHandler: number | MockHandler, data?: any) => {
                if (typeof statusOrHandler === 'function') {
                    this.register('get', url, statusOrHandler)
                } else {
                    this.register('get', url, () => [statusOrHandler, data])
                }
            },
            passThrough: () => { /* no-op */ }
        }
    }

    public onPost(url: string | RegExp) {
        return {
            reply: (statusOrHandler: number | MockHandler, data?: any) => {
                if (typeof statusOrHandler === 'function') {
                    this.register('post', url, statusOrHandler)
                } else {
                    this.register('post', url, () => [statusOrHandler, data])
                }
            }
        }
    }

    public onPut(url: string | RegExp) {
        return {
            reply: (statusOrHandler: number | MockHandler, data?: any) => {
                if (typeof statusOrHandler === 'function') {
                    this.register('put', url, statusOrHandler)
                } else {
                    this.register('put', url, () => [statusOrHandler, data])
                }
            }
        }
    }

    public onPatch(url: string | RegExp) {
        return {
            reply: (statusOrHandler: number | MockHandler, data?: any) => {
                if (typeof statusOrHandler === 'function') {
                    this.register('patch', url, statusOrHandler)
                } else {
                    this.register('patch', url, () => [statusOrHandler, data])
                }
            }
        }
    }

    public onDelete(url: string | RegExp) {
        return {
            reply: (statusOrHandler: number | MockHandler, data?: any) => {
                if (typeof statusOrHandler === 'function') {
                    this.register('delete', url, statusOrHandler)
                } else {
                    this.register('delete', url, () => [statusOrHandler, data])
                }
            }
        }
    }

    private register(method: string, url: string | RegExp, handler: MockHandler) {
        // Unshift to give priority to later registered handlers (LIFO like msw usually?) 
        // Or push? Let's use push but be mindful of order. actually msw uses first match.
        // Let's use find() above which is first match, so we should allow override by PREPENDING if we want overrides?
        // Actually usually standard is definition order. Let's stick to push (FIFO matching).
        this.handlers.push({ method, matcher: url, handler })
    }
}
