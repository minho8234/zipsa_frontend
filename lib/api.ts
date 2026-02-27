import axios from 'axios'
import { ChatRequest, ChatResponse, ApiResponse, UserPreferences } from '@/types'

/* ── Axios instance ─────────────────────────────── */
const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.response.use(
  res => res,
  err => {
    console.error('[API Error]', err.response?.data ?? err.message)
    return Promise.reject(err)
  }
)

/* ── Chat API ───────────────────────────────────── */
export const chatApi = {
  /** Send a message (non-streaming) */
  send: async (payload: ChatRequest): Promise<ChatResponse> => {
    const res = await api.post<ApiResponse<ChatResponse>>('/chat', payload)
    return res.data.data
  },

  /** Create streaming URL for SSE */
  streamUrl: (message: string, sessionId?: string) => {
    const params = new URLSearchParams({ message })
    if (sessionId) params.set('sessionId', sessionId)
    return `/api/chat?${params}`
  },

  /** Get session history */
  getSessions: async (): Promise<any[]> => {
    const res = await api.get('/sessions')
    return res.data.data
  },

  /** Get session detail */
  getSession: async (id: string): Promise<any> => {
    const res = await api.get(`/sessions/${id}`)
    return res.data.data
  },
}

/* ── User API ───────────────────────────────────── */
export const userApi = {
  /** Save onboarding preferences */
  savePreferences: async (prefs: UserPreferences): Promise<void> => {
    await api.patch('/user/preferences', prefs)
  },

  /** Get user profile */
  getProfile: async (): Promise<any> => {
    const res = await api.get('/user/profile')
    return res.data.data
  },

  /** Save user cat */
  saveUserCat: async (data: FormData): Promise<any> => {
    const res = await api.post('/user/cats', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data.data
  },
}

/* ── Meme API ───────────────────────────────────── */
export const memeApi = {
  /** Generate meme from uploaded image */
  generate: async (file: File, mood: string): Promise<any> => {
    const form = new FormData()
    form.append('image', file)
    form.append('mood', mood)
    const res = await api.post('/meme/generate', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data.data
  },
}

export default api
