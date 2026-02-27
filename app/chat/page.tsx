'use client'

import { useState, useRef, useEffect, useCallback, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send, Plus, History, X, Cat, MapPin, Sparkles, Loader2,
  RotateCcw, Copy, ThumbsUp, ThumbsDown, ChevronLeft
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { ChatMessage, ChatSession, AgentType } from '@/types'
import { CatCardInline } from '@/components/cat/CatCardInline'
import Link from 'next/link'

const MotionDiv = motion.div as any

/* ── Agent Label Map ────────────────────────────── */
const agentMeta: Record<AgentType, { label: string; icon: ReactNode; color: string }> = {
  liaison:    { label: 'Liaison',    icon: <MapPin className="w-3 h-3" />,     color: 'bg-amber-warm/20 text-amber-accent' },
  matchmaker: { label: 'Matchmaker', icon: <Sparkles className="w-3 h-3" />,  color: 'bg-[#E8D5F5]/40 text-[#8B4FC8]' },
  router:     { label: 'ZIPSA AI',   icon: <Cat className="w-3 h-3" />,        color: 'bg-mist text-charcoal-500' },
}

/* ── Quick Prompts ──────────────────────────────── */
const quickPrompts = [
  { text: '서울 강남구 유기묘 알아봐줘', agent: 'liaison' },
  { text: '털 안 빠지고 얌전한 품종 추천해줘', agent: 'matchmaker' },
  { text: '아이 있는 집에 잘 맞는 고양이가 뭐야?', agent: 'matchmaker' },
  { text: '처음 키우는데 어떤 품종이 좋아?', agent: 'matchmaker' },
]

/* ── Initial welcome message ────────────────────── */
const welcomeMessage: ChatMessage = {
  id:        'welcome',
  role:      'assistant',
  content:   '안녕하세요! 저는 ZIPSA의 AI 집사예요 🐱\n\n유기묘 입양 정보를 찾으시나요, 아니면 나에게 맞는 품종을 추천받고 싶으신가요?\n\n**편하게 말씀해 주세요 — 무엇이든 도와드릴게요!**',
  agentType: 'router',
  timestamp: new Date().toISOString(),
}

export default function ChatPage() {
  const { data: session } = useSession()
  const [sessions,       setSessions]       = useState<ChatSession[]>([])
  const [activeSession,  setActiveSession]  = useState<ChatSession | null>(null)
  const [messages,       setMessages]       = useState<ChatMessage[]>([welcomeMessage])
  const [input,          setInput]          = useState('')
  const [loading,        setLoading]        = useState(false)
  const [sidebarOpen,    setSidebarOpen]    = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef    = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`
    }
  }, [input])

  /* ── Send message ─────────────────────────────── */
  const handleSend = useCallback(async (text?: string) => {
    const content = (text ?? input).trim()
    if (!content || loading) return

    const userMsg: ChatMessage = {
      id:        `user-${Date.now()}`,
      role:      'user',
      content,
      timestamp: new Date().toISOString(),
    }
    const loadingMsg: ChatMessage = {
      id:        `ai-loading-${Date.now()}`,
      role:      'assistant',
      content:   '',
      agentType: 'router',
      timestamp: new Date().toISOString(),
      isLoading: true,
    }

    setMessages(prev => [...prev, userMsg, loadingMsg])
    setInput('')
    setLoading(true)

    try {
      // TODO: Replace with real FastAPI call
      // const res = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message: content }) })
      // const data = await res.json()

      // ── Mock response ──
      await new Promise(r => setTimeout(r, 1500))
      const mockResponse: ChatMessage = {
        id:        `ai-${Date.now()}`,
        role:      'assistant',
        content:   getMockResponse(content),
        agentType: detectAgent(content),
        timestamp: new Date().toISOString(),
      }
      setMessages(prev => prev.filter(m => !m.isLoading).concat(mockResponse))
    } catch (err) {
      setMessages(prev => prev.filter(m => !m.isLoading).concat({
        id:        `err-${Date.now()}`,
        role:      'assistant',
        content:   '죄송해요, 일시적인 오류가 발생했어요. 잠시 후 다시 시도해주세요.',
        agentType: 'router',
        timestamp: new Date().toISOString(),
      }))
    } finally {
      setLoading(false)
    }
  }, [input, loading])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-dvh flex bg-cream-50 overflow-hidden">

      {/* ── Sidebar ─────────────────────────────── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <MotionDiv
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal-800/20 z-30 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <ChatSidebar
              sessions={sessions}
              activeId={activeSession?.id}
              onSelect={s => { setActiveSession(s); setSidebarOpen(false) }}
              onNew={() => { setMessages([welcomeMessage]); setActiveSession(null); setSidebarOpen(false) }}
              onClose={() => setSidebarOpen(false)}
            />
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar (always visible on lg+) */}
      <div className="hidden lg:block">
        <ChatSidebar
          sessions={sessions}
          activeId={activeSession?.id}
          onSelect={setActiveSession}
          onNew={() => { setMessages([welcomeMessage]); setActiveSession(null) }}
        />
      </div>

      {/* ── Main Chat Area ───────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Chat Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-mist-dark bg-cream-50/80 backdrop-blur-sm flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-mist transition-all"
            >
              <History className="w-4 h-4 text-charcoal-500" />
            </button>
            <Link href="/" className="lg:hidden flex items-center gap-1.5 text-charcoal-700">
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-charcoal-800 rounded-full flex items-center justify-center text-sm">🐱</div>
              <div>
                <div className="text-sm font-medium text-charcoal-800">ZIPSA AI 집사</div>
                <div className="text-xs text-charcoal-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  온라인
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => { setMessages([welcomeMessage]); setActiveSession(null) }}
            className="flex items-center gap-1.5 text-sm text-charcoal-500 px-3 py-1.5 rounded-lg hover:bg-mist transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:block">새 대화</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map(msg => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
          </AnimatePresence>

          {/* Quick prompts — shown when only welcome message */}
          {messages.length === 1 && (
            <MotionDiv
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg"
            >
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(p.text)}
                  className="text-left text-sm px-4 py-3 rounded-xl bg-cream-100 border border-mist-dark
                             text-charcoal-700 hover:bg-cream-200 hover:border-amber-warm transition-all
                             shadow-card hover:-translate-y-0.5"
                >
                  {p.text}
                </button>
              ))}
            </MotionDiv>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="px-4 sm:px-6 py-4 border-t border-mist-dark bg-cream-50/80 backdrop-blur-sm flex-shrink-0">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-3 items-end bg-cream-100 border border-mist-dark rounded-xl p-2.5 shadow-card
                            focus-within:border-charcoal-400 focus-within:shadow-card-lg transition-all">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="유기묘 입양, 품종 추천 등 무엇이든 물어보세요..."
                rows={1}
                disabled={loading}
                className="flex-1 resize-none bg-transparent text-sm text-charcoal-800 placeholder:text-charcoal-400
                           outline-none leading-relaxed pt-1 pb-0 px-1 max-h-40 min-h-[24px] disabled:opacity-50"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                className="flex-shrink-0 w-9 h-9 rounded-lg bg-charcoal-800 text-cream-100 flex items-center justify-center
                           hover:bg-charcoal-700 disabled:opacity-40 disabled:cursor-not-allowed
                           transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                {loading
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : <Send className="w-4 h-4" />
                }
              </button>
            </div>
            <p className="text-xs text-charcoal-400 text-center mt-2">
              Enter로 전송 · Shift+Enter로 줄바꿈
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Message Bubble Component ───────────────────── */
function MessageBubble({ message }: { message: ChatMessage }) {
  const [copied, setCopied] = useState(false)
  const meta = message.agentType ? agentMeta[message.agentType] : null

  const copyText = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (message.role === 'user') {
    return (
      <MotionDiv
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
        className="flex justify-end gap-2.5"
      >
        <div className="max-w-[75%] px-4 py-3 bg-charcoal-800 text-cream-100 rounded-xl rounded-tr-sm text-sm leading-relaxed">
          {message.content}
        </div>
        <div className="w-8 h-8 rounded-full bg-amber-warm/30 flex-shrink-0 flex items-center justify-center text-xs font-medium text-amber-accent mt-1">
          나
        </div>
      </MotionDiv>
    )
  }

  return (
    <MotionDiv
      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      className="flex gap-2.5 group"
    >
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-charcoal-800 flex-shrink-0 flex items-center justify-center text-sm mt-1">
        🐱
      </div>

      <div className="flex-1 max-w-[85%]">
        {/* Agent badge */}
        {meta && (
          <div className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full mb-2 ${meta.color}`}>
            {meta.icon}
            {meta.label}
          </div>
        )}

        {/* Bubble */}
        <div className="px-4 py-3 bg-cream-100 border border-mist-dark rounded-xl rounded-tl-sm text-sm leading-relaxed text-charcoal-800">
          {message.isLoading ? (
            <div className="flex gap-1.5 items-center h-4">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-charcoal-400 animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
          ) : (
            <div
              className="chat-message-prose whitespace-pre-wrap"
              dangerouslySetInnerHTML={{
                __html: message.content
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\n/g, '<br/>')
              }}
            />
          )}
        </div>

        {/* Cat Cards if any */}
        {message.catCards && message.catCards.length > 0 && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {message.catCards.map(cat => (
              <CatCardInline key={cat.id} cat={cat} />
            ))}
          </div>
        )}

        {/* Action buttons */}
        {!message.isLoading && (
          <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={copyText}
              className="flex items-center gap-1 text-xs text-charcoal-400 hover:text-charcoal-700 transition-colors">
              <Copy className="w-3 h-3" />
              {copied ? '복사됨' : '복사'}
            </button>
            <button className="text-xs text-charcoal-400 hover:text-green-600 transition-colors">
              <ThumbsUp className="w-3 h-3" />
            </button>
            <button className="text-xs text-charcoal-400 hover:text-red-500 transition-colors">
              <ThumbsDown className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </MotionDiv>
  )
}

/* ── Chat Sidebar Component ─────────────────────── */
function ChatSidebar({
  sessions, activeId, onSelect, onNew, onClose
}: {
  sessions: ChatSession[]
  activeId?: string
  onSelect: (s: ChatSession) => void
  onNew: () => void
  onClose?: () => void
}) {
  return (
    <MotionDiv
      initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-[260px] flex-shrink-0 h-full border-r border-mist-dark bg-cream-100
                 flex flex-col fixed lg:relative left-0 top-0 bottom-0 z-40"
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-mist-dark">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg">🐾</span>
          <span className="font-display font-bold text-charcoal-800">ZIPSA</span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-mist transition-all lg:hidden">
            <X className="w-4 h-4 text-charcoal-400" />
          </button>
        )}
      </div>

      {/* New Chat Button */}
      <div className="p-3">
        <button
          onClick={onNew}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
                     bg-charcoal-800 text-cream-100 text-sm font-medium
                     hover:bg-charcoal-700 transition-all"
        >
          <Plus className="w-4 h-4" />
          새 대화 시작
        </button>
      </div>

      {/* Session List */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {sessions.length === 0 ? (
          <div className="text-center py-10 text-charcoal-400">
            <History className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-xs">이전 대화 없음</p>
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-xs text-charcoal-400 px-2 py-1 font-medium">최근 대화</p>
            {sessions.map(s => (
              <button
                key={s.id}
                onClick={() => onSelect(s)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all
                  ${s.id === activeId
                    ? 'bg-charcoal-800 text-cream-100'
                    : 'text-charcoal-700 hover:bg-mist'
                  }`}
              >
                <div className="font-medium truncate">{s.title}</div>
                <div className={`text-xs mt-0.5 truncate ${s.id === activeId ? 'text-cream-300/70' : 'text-charcoal-400'}`}>
                  {s.lastMessage}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </MotionDiv>
  )
}

/* ── Helpers (mock) ─────────────────────────────── */
function detectAgent(text: string): AgentType {
  if (/유기|보호소|입양|지역/.test(text)) return 'liaison'
  if (/품종|추천|털|에너지|활발|얌전|매칭/.test(text)) return 'matchmaker'
  return 'router'
}

function getMockResponse(text: string): string {
  if (/유기|보호소/.test(text)) {
    return '보호소 데이터를 검색하고 있어요! 🔍\n\n현재 해당 조건의 유기묘를 3마리 찾았어요. 입양 절차와 보호소 연락처도 함께 알려드릴게요.\n\n**입양 시 주의사항**\n- 입양 전 반드시 보호소 방문 상담을 받으세요\n- 격리 기간(약 2주) 동안의 준비를 해주세요\n- 기본 의료비(중성화, 백신)가 발생할 수 있어요'
  }
  if (/품종|추천/.test(text)) {
    return '생활 패턴을 고려해서 딱 맞는 품종을 찾아봤어요! ✨\n\n**추천 품종 TOP 3**\n\n**1. 러시안 블루** — 조용하고 독립적, 털 빠짐 ⭐️\n**2. 버만** — 온순하고 사람을 잘 따름, 중간 에너지\n**3. 브리티시 숏헤어** — 독립적이고 적응력 좋음\n\n더 자세히 알고 싶은 품종이 있나요?'
  }
  return '네, 이해했어요! 🐱 유기묘 입양 정보를 원하시면 **"서울 유기묘 찾아줘"**,\n품종 추천을 원하시면 **"털 안 빠지는 품종 추천해줘"** 라고 말씀해 주세요.'
}
