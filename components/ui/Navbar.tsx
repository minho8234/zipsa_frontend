'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Camera, User, LogOut, ChevronDown, Sparkles } from 'lucide-react'
import Image from 'next/image'

const MotionDiv = motion.div as any

export function Navbar() {
  const { data: session, status } = useSession()
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <nav className="max-w-5xl mx-auto flex items-center justify-between
                      bg-cream-50/80 backdrop-blur-md border border-mist-dark
                      rounded-xl px-5 py-2.5 shadow-card">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl group-hover:animate-float transition-all">🐾</span>
          <span className="font-display font-bold text-lg text-charcoal-800">ZIPSA</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/chat"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-charcoal-600
                       hover:bg-mist hover:text-charcoal-800 transition-all">
            <MessageCircle className="w-4 h-4" />
            AI 집사
          </Link>
          <Link href="/meme"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-charcoal-600
                       hover:bg-mist hover:text-charcoal-800 transition-all">
            <Camera className="w-4 h-4" />
            냥심 번역기
          </Link>
        </div>

        {/* Auth Section */}
        <div className="flex items-center gap-2">
          {status === 'loading' ? (
            <div className="w-8 h-8 rounded-full shimmer" />
          ) : session ? (
            /* Profile Dropdown */
            <div className="relative">
              <button
                onClick={() => setProfileOpen(v => !v)}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-mist transition-all"
              >
                {session.user?.image ? (
                  <Image src={session.user.image} alt="" width={28} height={28}
                    className="rounded-full object-cover" />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-amber-warm/40 flex items-center justify-center text-xs font-medium text-amber-accent">
                    {session.user?.name?.[0] ?? '?'}
                  </div>
                )}
                <span className="hidden sm:block text-sm text-charcoal-700 max-w-[100px] truncate">
                  {session.user?.name}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-charcoal-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <MotionDiv
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-52 bg-cream-50 border border-mist-dark
                               rounded-xl shadow-card-lg overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-mist">
                      <p className="text-xs text-charcoal-400">로그인 계정</p>
                      <p className="text-sm font-medium text-charcoal-800 truncate mt-0.5">{session.user?.email}</p>
                    </div>
                    <div className="p-1.5">
                      <Link href="/profile"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-charcoal-700 hover:bg-mist transition-all">
                        <User className="w-4 h-4" /> 내 프로필
                      </Link>
                      <button
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-charcoal-700 hover:bg-mist transition-all text-left"
                      >
                        <LogOut className="w-4 h-4" /> 로그아웃
                      </button>
                    </div>
                  </MotionDiv>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link href="/auth/signin"
                className="text-sm text-charcoal-600 px-3 py-1.5 rounded-lg hover:bg-mist transition-all hidden sm:block">
                로그인
              </Link>
              <Link href="/onboarding"
                className="text-sm bg-charcoal-800 text-cream-100 px-4 py-1.5 rounded-lg
                           hover:bg-charcoal-700 transition-all font-medium">
                시작하기
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
