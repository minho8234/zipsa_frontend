import { create } from 'zustand'
import { ChatMessage, ChatSession, AgentType } from '@/types'

/* ── Chat Store ─────────────────────────────────── */
interface ChatStore {
  sessions:      ChatSession[]
  activeSession: ChatSession | null
  messages:      ChatMessage[]
  isLoading:     boolean

  // Actions
  setActiveSession: (session: ChatSession | null) => void
  addMessage:       (msg: ChatMessage) => void
  replaceLoadingMsg: (msg: ChatMessage) => void
  startNewSession:   () => void
  setLoading:        (v: boolean) => void
  addSession:        (s: ChatSession) => void
}

const WELCOME_MSG: ChatMessage = {
  id:        'welcome',
  role:      'assistant',
  content:   '안녕하세요! 저는 ZIPSA의 AI 집사예요 🐱\n\n유기묘 입양 정보를 찾으시나요, 아니면 나에게 맞는 품종을 추천받고 싶으신가요?\n\n**편하게 말씀해 주세요 — 무엇이든 도와드릴게요!**',
  agentType: 'router',
  timestamp: new Date().toISOString(),
}

export const useChatStore = create<ChatStore>((set, get) => ({
  sessions:      [],
  activeSession: null,
  messages:      [WELCOME_MSG],
  isLoading:     false,

  setActiveSession: (session) => {
    set({
      activeSession: session,
      messages:      session?.messages ?? [WELCOME_MSG],
    })
  },

  addMessage: (msg) => {
    set(state => ({ messages: [...state.messages, msg] }))
  },

  replaceLoadingMsg: (msg) => {
    set(state => ({
      messages: state.messages.filter(m => !m.isLoading).concat(msg),
      isLoading: false,
    }))
  },

  startNewSession: () => {
    set({ activeSession: null, messages: [WELCOME_MSG] })
  },

  setLoading: (v) => set({ isLoading: v }),

  addSession: (s) => {
    set(state => ({
      sessions: [s, ...state.sessions.filter(x => x.id !== s.id)],
    }))
  },
}))

/* ── User Store ─────────────────────────────────── */
interface UserStore {
  onboarded:   boolean
  preferences: Record<string, any> | null
  setOnboarded: (v: boolean) => void
  setPreferences: (p: Record<string, any>) => void
}

export const useUserStore = create<UserStore>((set) => ({
  onboarded:   false,
  preferences: null,
  setOnboarded:   (v) => set({ onboarded: v }),
  setPreferences: (p) => set({ preferences: p }),
}))
