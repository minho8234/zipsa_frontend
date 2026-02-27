'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Cat, MapPin, Sparkles, Heart, MessageCircle, Camera } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { Navbar } from '@/components/ui/Navbar'

const MotionDiv = motion.div as any

/* ── Animation Variants ─────────────────────────── */
const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

/* ── Feature Cards Data ─────────────────────────── */
const features = [
  {
    icon:    <MapPin className="w-5 h-5" />,
    agent:   'Liaison',
    label:   '유기묘 찾기',
    desc:    '전국 보호소 실시간 검색. 지역, 나이, 성별로 조건 필터링하고 입양 절차까지 안내받으세요.',
    color:   'bg-amber-warm/20 text-amber-accent',
    example: '"서울 마포구 여아 유기묘 찾아줘"',
  },
  {
    icon:    <Sparkles className="w-5 h-5" />,
    agent:   'Matchmaker',
    label:   '품종 매칭',
    desc:    '생활 패턴과 주거 환경을 분석해 딱 맞는 품종을 추천. 털 빠짐, 에너지, 독립성까지 고려해요.',
    color:   'bg-[#E8D5F5]/40 text-[#8B4FC8]',
    example: '"혼자 사는데 털 안 빠지는 얌전한 냥이"',
  },
  {
    icon:    <Camera className="w-5 h-5" />,
    agent:   'Meme',
    label:   '냥심 번역기',
    desc:    '우리 냥이 사진을 올리면 고양이의 도도한 속마음을 번역해드려요. 공유용 짤도 바로 생성!',
    color:   'bg-[#D5EBF5]/50 text-[#1E7FA8]',
    example: '"이 표정 무슨 생각하는 거야?"',
  },
]

/* ── Floating Cat Emoji decorations ─────────────── */
const floatingCats = [
  { emoji: '🐱', top: '8%',  left: '6%',  delay: 0 },
  { emoji: '🐾', top: '15%', right: '8%', delay: 0.5 },
  { emoji: '😸', top: '65%', left: '3%',  delay: 1 },
  { emoji: '🐈', top: '72%', right: '5%', delay: 0.8 },
]

/* ── Demo conversation ──────────────────────────── */
const demoMessages = [
  { role: 'user', text: '혼자 살고 있는데 처음 고양이 키워보려고요. 털이 많이 안 빠지는 애로 추천해줘.' },
  { role: 'ai',   text: '첫 집사님이시군요! 😊 혼자 계신 분께는 **버만**이나 **러시안 블루**를 추천드려요. 털 빠짐이 적고 독립적이면서도 저녁엔 다가와 곁에 있어주는 성격이라 직장인분들께 딱이에요.' },
  { role: 'user', text: '러시안 블루 더 알려줘!' },
]

export default function HomePage() {
  const { data: session } = useSession()

  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />

      {/* ── Hero ─────────────────────────────────── */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden px-4 pt-24 pb-20">

        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-[600px] h-[600px] rounded-full bg-amber-warm/10 blur-3xl -translate-x-1/2" />
          <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-[#D5EBF5]/30 blur-3xl translate-x-1/2" />
        </div>

        {/* Floating decorations */}
        {floatingCats.map((c, i) => (
          <MotionDiv
            key={i}
            className="absolute hidden lg:block text-3xl select-none"
            style={{ top: c.top, left: (c as any).left, right: (c as any).right }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, delay: c.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            {c.emoji}
          </MotionDiv>
        ))}

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Badge */}
          <MotionDiv
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-charcoal-800/5 border border-charcoal-800/10 text-sm text-charcoal-600 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-accent animate-pulse-soft" />
            3-Agent AI System — Liaison · Matchmaker · Defense
          </MotionDiv>

          {/* Headline */}
          <MotionDiv variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-charcoal-800 mb-6">
              나에게 딱 맞는
              <br />
              <span className="italic text-amber-accent">냥이</span>를 찾아드려요
            </h1>
          </MotionDiv>

          <MotionDiv variants={fadeUp} initial="hidden" animate="visible" custom={2}>
            <p className="text-lg text-charcoal-500 leading-relaxed mb-10 max-w-xl mx-auto text-pretty">
              유기묘 입양부터 품종 매칭까지 — ZIPSA의 AI 집사가 당신의 라이프스타일을 분석해
              가장 잘 어울리는 고양이를 연결해드립니다.
            </p>
          </MotionDiv>

          {/* CTA Buttons */}
          <MotionDiv
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link
              href="/chat"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-charcoal-800 text-cream-100 rounded-xl font-medium text-base hover:bg-charcoal-700 transition-all shadow-card hover:shadow-card-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              집사 AI와 대화 시작
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/meme"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-cream-100 border border-mist-dark text-charcoal-700 rounded-xl font-medium text-base hover:bg-cream-200 hover:border-amber-warm transition-all shadow-card hover:-translate-y-0.5"
            >
              <Camera className="w-4 h-4" />
              냥심 번역기 체험
            </Link>
          </MotionDiv>

          {/* Stats */}
          <MotionDiv
            variants={fadeUp} initial="hidden" animate="visible" custom={4}
            className="flex items-center justify-center gap-8 mt-14 text-charcoal-500"
          >
            {[
              ['3,200+', '보호소 연동'],
              ['12,000+', '품종 데이터'],
              ['98%', '사용자 만족도'],
            ].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="font-display text-2xl font-semibold text-charcoal-800">{num}</div>
                <div className="text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </MotionDiv>
        </div>
      </section>

      {/* ── Demo Chat Preview ────────────────────── */}
      <section className="py-20 px-4 bg-cream-100">
        <div className="max-w-4xl mx-auto">
          <MotionDiv
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-800 mb-4">
              이렇게 대화해보세요
            </h2>
            <p className="text-charcoal-500">자연어로 말하면 AI가 알아서 이해해요</p>
          </MotionDiv>

          {/* Chat Demo Box */}
          <MotionDiv
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            className="bg-cream-50 rounded-xl3 border border-mist-dark shadow-card-lg overflow-hidden"
          >
            {/* Header bar */}
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-mist bg-cream-100">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28CA41]" />
              <span className="ml-3 text-sm text-charcoal-500 font-mono">zipsa.app/chat</span>
            </div>

            {/* Messages */}
            <div className="p-6 space-y-4">
              {demoMessages.map((msg, i) => (
                <MotionDiv
                  key={i}
                  variants={fadeUp} initial="hidden" whileInView="visible"
                  viewport={{ once: true }} custom={i * 0.5 + 0.5}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm ${
                    msg.role === 'ai'
                      ? 'bg-charcoal-800 text-cream-100'
                      : 'bg-amber-warm/30 text-amber-accent'
                  }`}>
                    {msg.role === 'ai' ? '🐱' : '나'}
                  </div>

                  {/* Bubble */}
                  <div className={`max-w-[75%] px-4 py-3 rounded-xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-charcoal-800 text-cream-100 rounded-tr-sm'
                      : 'bg-cream-100 border border-mist-dark text-charcoal-800 rounded-tl-sm'
                  }`}>
                    <span dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                  </div>
                </MotionDiv>
              ))}

              {/* Typing indicator */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-charcoal-800 flex items-center justify-center text-sm">🐱</div>
                <div className="px-4 py-3 bg-cream-100 border border-mist-dark rounded-xl rounded-tl-sm">
                  <div className="flex gap-1.5 items-center h-4">
                    {[0, 1, 2].map(i => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-charcoal-400 animate-bounce"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* ── Features ─────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <MotionDiv
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal-800 mb-4">
              세 가지 AI 에이전트
            </h2>
            <p className="text-charcoal-500">각각의 역할에 특화된 AI가 최적의 답변을 드려요</p>
          </MotionDiv>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <MotionDiv
                key={f.agent}
                variants={fadeUp} initial="hidden" whileInView="visible"
                viewport={{ once: true }} custom={i * 0.15}
                className="group cat-card bg-cream-50 border border-mist-dark rounded-xl3 p-6 cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  {f.icon}
                </div>
                <div className="text-xs font-mono text-charcoal-400 mb-1">{f.agent}</div>
                <h3 className="font-serif-kr text-xl font-semibold text-charcoal-800 mb-3">{f.label}</h3>
                <p className="text-sm text-charcoal-500 leading-relaxed mb-4">{f.desc}</p>
                <div className="px-3 py-2 bg-mist rounded-lg text-xs text-charcoal-600 font-mono leading-relaxed">
                  {f.example}
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────── */}
      <section className="py-20 px-4 bg-charcoal-800">
        <div className="max-w-2xl mx-auto text-center">
          <MotionDiv variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="text-4xl mb-4 animate-float">🐱</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-cream-100 mb-4">
              오늘 당신의 냥이를 만나보세요
            </h2>
            <p className="text-cream-300/70 mb-8">
              회원가입하면 맞춤 추천과 입양 히스토리를 저장할 수 있어요.
            </p>
            <Link
              href={session ? '/chat' : '/onboarding'}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-amber-accent text-cream-50 rounded-xl font-semibold text-base hover:bg-amber-light transition-all shadow-amber hover:-translate-y-0.5"
            >
              <Heart className="w-4 h-4" />
              {session ? '채팅 계속하기' : '무료로 시작하기'}
            </Link>
          </MotionDiv>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer className="py-8 px-4 border-t border-mist-dark bg-cream-50">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-charcoal-400">
          <div className="flex items-center gap-2">
            <span className="text-lg">🐾</span>
            <span className="font-serif-kr font-medium text-charcoal-700">ZIPSA</span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-charcoal-700 transition-colors">개인정보처리방침</Link>
            <Link href="/terms"   className="hover:text-charcoal-700 transition-colors">이용약관</Link>
            <Link href="/meme"    className="hover:text-charcoal-700 transition-colors">냥심 번역기</Link>
          </div>
          <p>© 2026 ZIPSA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
