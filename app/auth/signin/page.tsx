'use client'

import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const MotionDiv = motion.div as any

const providers = [
  {
    id:    'google',
    label: 'Google로 계속하기',
    icon:  (
      <svg viewBox="0 0 24 24" className="w-5 h-5">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
    ),
    bg:    'bg-white border border-[#DADCE0] hover:bg-gray-50',
    text:  'text-[#3C4043]',
  },
  {
    id:    'kakao',
    label: '카카오로 계속하기',
    icon:  <span className="text-lg leading-none">💬</span>,
    bg:    'bg-[#FEE500] hover:bg-[#F4DC00]',
    text:  'text-[#191919]',
  },
  {
    id:    'naver',
    label: '네이버로 계속하기',
    icon:  (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#03C75A">
        <path d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z"/>
      </svg>
    ),
    bg:    'bg-[#03C75A] hover:bg-[#02B350]',
    text:  'text-white',
  },
]

export default function SignInPage() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleSignIn = async (providerId: string) => {
    setLoading(providerId)
    await signIn(providerId, { callbackUrl: '/onboarding' })
  }

  return (
    <div className="min-h-dvh bg-cream-50 flex flex-col items-center justify-center px-4">

      {/* Card */}
      <MotionDiv
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-3xl">🐾</span>
            <span className="font-display font-bold text-2xl text-charcoal-800">ZIPSA</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-charcoal-800 mb-2">
            집사 생활을 시작해보세요
          </h1>
          <p className="text-sm text-charcoal-500">
            소셜 계정으로 간편하게 로그인하고<br />나에게 맞는 냥이를 찾아보세요
          </p>
        </div>

        {/* Provider buttons */}
        <div className="space-y-2.5 mb-6">
          {providers.map(p => (
            <button
              key={p.id}
              onClick={() => handleSignIn(p.id)}
              disabled={!!loading}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl font-medium text-sm
                          transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed
                          shadow-card ${p.bg} ${p.text}`}
            >
              <span className="w-6 flex justify-center">{p.icon}</span>
              <span className="flex-1 text-center">
                {loading === p.id ? '연결 중...' : p.label}
              </span>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-charcoal-400">
          로그인하면{' '}
          <Link href="/terms" className="underline hover:text-charcoal-700">이용약관</Link>과{' '}
          <Link href="/privacy" className="underline hover:text-charcoal-700">개인정보처리방침</Link>에
          동의하게 됩니다.
        </p>
      </MotionDiv>

      {/* Cat decoration */}
      <MotionDiv
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 text-charcoal-300 text-xs"
      >
        🐾 ZIPSA — 나만의 냥이 집사 AI
      </MotionDiv>
    </div>
  )
}
