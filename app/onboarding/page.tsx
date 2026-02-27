'use client'

import { useState, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, CheckCircle2, Home, Baby, Dog, Briefcase, Heart, Wallet } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { UserPreferences, HousingType, ExperienceLevel } from '@/types'
import Link from 'next/link'

const MotionDiv = motion.div as any

/* ── Step definitions ────────────────────────────── */
const TOTAL_STEPS = 5

type StepId = 'housing' | 'lifestyle' | 'experience' | 'preferences' | 'done'

interface OnboardingState extends Partial<UserPreferences> {}

/* ── Option Button Component ─────────────────────── */
function OptionBtn({
  selected, onClick, icon, label, sublabel
}: { selected: boolean; onClick: () => void; icon: ReactNode; label: string; sublabel?: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border-2 text-left
                  transition-all hover:-translate-y-0.5 ${
        selected
          ? 'border-charcoal-800 bg-charcoal-800 text-cream-100'
          : 'border-mist-dark bg-cream-100 hover:border-charcoal-400 text-charcoal-700'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
        selected ? 'bg-cream-100/10' : 'bg-mist'
      }`}>
        {icon}
      </div>
      <div>
        <div className={`font-medium ${selected ? 'text-cream-100' : 'text-charcoal-800'}`}>{label}</div>
        {sublabel && (
          <div className={`text-xs mt-0.5 ${selected ? 'text-cream-300/60' : 'text-charcoal-400'}`}>{sublabel}</div>
        )}
      </div>
      {selected && <CheckCircle2 className="w-5 h-5 text-amber-warm ml-auto flex-shrink-0" />}
    </button>
  )
}

function ToggleBtn({
  selected, onClick, label, emoji
}: { selected: boolean; onClick: () => void; label: string; emoji: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-medium
                  transition-all ${
        selected
          ? 'border-charcoal-800 bg-charcoal-800 text-cream-100'
          : 'border-mist-dark bg-cream-100 text-charcoal-700 hover:border-charcoal-400'
      }`}
    >
      <span>{emoji}</span>
      {label}
    </button>
  )
}

export default function OnboardingPage() {
  const router = useRouter()
  const [step,    setStep]    = useState(1)
  const [state,   setState]   = useState<OnboardingState>({})
  const [submitting, setSubmitting] = useState(false)

  const update = (patch: Partial<OnboardingState>) => setState(prev => ({ ...prev, ...patch }))

  const next = () => setStep(s => Math.min(s + 1, TOTAL_STEPS))
  const prev = () => setStep(s => Math.max(s - 1, 1))

  const handleFinish = async () => {
    setSubmitting(true)
    // TODO: POST /api/user/preferences
    await new Promise(r => setTimeout(r, 1200))
    router.push('/chat')
  }

  const progress = (step / TOTAL_STEPS) * 100

  return (
    <div className="min-h-dvh bg-cream-50 flex flex-col">

      {/* Top bar */}
      <div className="px-4 py-4 flex items-center gap-4">
        <Link href="/" className="text-sm text-charcoal-500 hover:text-charcoal-800 transition-colors">
          ← 홈으로
        </Link>
        <div className="flex-1 h-1.5 bg-mist rounded-full overflow-hidden">
          <MotionDiv
            className="h-full bg-amber-accent rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
        <span className="text-sm text-charcoal-400 flex-shrink-0">{step} / {TOTAL_STEPS}</span>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">

          <AnimatePresence mode="wait">

            {/* ── Step 1: Housing ────────────────────────── */}
            {step === 1 && (
              <MotionDiv key="s1"
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <p className="text-amber-accent text-sm font-medium mb-2">Step 1</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-800 mb-2">어떤 곳에 사시나요?</h2>
                  <p className="text-charcoal-500 text-sm">주거 환경에 맞는 고양이를 추천해드려요</p>
                </div>
                <div className="space-y-2.5">
                  {([
                    { val: 'apartment', icon: <Home className="w-5 h-5" />,      label: '아파트 / 빌라', sublabel: '10평 이상' },
                    { val: 'house',     icon: <Home className="w-5 h-5" />,      label: '단독주택',      sublabel: '마당 있음' },
                    { val: 'studio',    icon: <Home className="w-5 h-5" />,      label: '원룸 / 오피스텔', sublabel: '혼자 거주' },
                    { val: 'share',     icon: <Home className="w-5 h-5" />,      label: '셰어하우스',    sublabel: '룸메이트 있음' },
                  ] as { val: HousingType; icon: ReactNode; label: string; sublabel: string }[]).map(opt => (
                    <OptionBtn
                      key={opt.val}
                      selected={state.housingType === opt.val}
                      onClick={() => update({ housingType: opt.val })}
                      icon={opt.icon} label={opt.label} sublabel={opt.sublabel}
                    />
                  ))}
                </div>
              </MotionDiv>
            )}

            {/* ── Step 2: Lifestyle ──────────────────────── */}
            {step === 2 && (
              <MotionDiv key="s2"
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <p className="text-amber-accent text-sm font-medium mb-2">Step 2</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-800 mb-2">생활 환경을 알려주세요</h2>
                  <p className="text-charcoal-500 text-sm">해당되는 항목을 모두 선택해주세요</p>
                </div>
                <div className="grid grid-cols-2 gap-2.5 mb-6">
                  <ToggleBtn
                    selected={!!state.hasChildren}
                    onClick={() => update({ hasChildren: !state.hasChildren })}
                    emoji="👶" label="아이 있음"
                  />
                  <ToggleBtn
                    selected={!!state.hasOtherPets}
                    onClick={() => update({ hasOtherPets: !state.hasOtherPets })}
                    emoji="🐶" label="다른 반려동물"
                  />
                  <ToggleBtn
                    selected={!!state.hasAllergy}
                    onClick={() => update({ hasAllergy: !state.hasAllergy })}
                    emoji="🤧" label="알레르기 있음"
                  />
                  <ToggleBtn
                    selected={!!state.workFromHome}
                    onClick={() => update({ workFromHome: !state.workFromHome })}
                    emoji="💻" label="재택근무"
                  />
                </div>
              </MotionDiv>
            )}

            {/* ── Step 3: Experience ─────────────────────── */}
            {step === 3 && (
              <MotionDiv key="s3"
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <p className="text-amber-accent text-sm font-medium mb-2">Step 3</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-800 mb-2">고양이 키운 경험이 있나요?</h2>
                  <p className="text-charcoal-500 text-sm">경험에 맞는 품종을 추천해드려요</p>
                </div>
                <div className="space-y-2.5">
                  {([
                    { val: 'none',       label: '처음이에요',      sublabel: '입문자 친화 품종을 추천해드려요', emoji: '🌱' },
                    { val: 'some',       label: '조금 있어요',     sublabel: '기본 케어는 할 수 있어요',         emoji: '🐾' },
                    { val: 'experienced',label: '여러 마리 키웠어요', sublabel: '특수 케어도 괜찮아요',          emoji: '🏆' },
                  ] as { val: ExperienceLevel; label: string; sublabel: string; emoji: string }[]).map(opt => (
                    <OptionBtn
                      key={opt.val}
                      selected={state.experience === opt.val}
                      onClick={() => update({ experience: opt.val })}
                      icon={<span className="text-xl">{opt.emoji}</span>}
                      label={opt.label} sublabel={opt.sublabel}
                    />
                  ))}
                </div>
              </MotionDiv>
            )}

            {/* ── Step 4: Preferences ────────────────────── */}
            {step === 4 && (
              <MotionDiv key="s4"
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8">
                  <p className="text-amber-accent text-sm font-medium mb-2">Step 4</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-charcoal-800 mb-2">어떤 냥이가 좋으세요?</h2>
                  <p className="text-charcoal-500 text-sm">활동성과 예산을 알려주세요</p>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-medium text-charcoal-700 mb-3">선호하는 에너지 레벨</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { val: 'calm',     label: '얌전한',  emoji: '😌' },
                      { val: 'moderate', label: '적당한',  emoji: '😊' },
                      { val: 'active',   label: '활발한',  emoji: '🏃' },
                    ].map(opt => (
                      <ToggleBtn
                        key={opt.val}
                        selected={state.preferredEnergy === opt.val as any}
                        onClick={() => update({ preferredEnergy: opt.val as any })}
                        emoji={opt.emoji} label={opt.label}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-charcoal-700 mb-3">월 예상 의료/용품 예산</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { val: 'low',    label: '5만원 미만',  emoji: '💰' },
                      { val: 'medium', label: '5-15만원',    emoji: '💰💰' },
                      { val: 'high',   label: '15만원 이상', emoji: '💰💰💰' },
                    ].map(opt => (
                      <ToggleBtn
                        key={opt.val}
                        selected={state.budget === opt.val as any}
                        onClick={() => update({ budget: opt.val as any })}
                        emoji={opt.emoji} label={opt.label}
                      />
                    ))}
                  </div>
                </div>
              </MotionDiv>
            )}

            {/* ── Step 5: Done ───────────────────────────── */}
            {step === 5 && (
              <MotionDiv key="s5"
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <MotionDiv
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
                  className="text-7xl mb-6"
                >
                  🎉
                </MotionDiv>
                <h2 className="font-display text-3xl font-bold text-charcoal-800 mb-3">
                  맞춤 프로필 완성!
                </h2>
                <p className="text-charcoal-500 mb-8 max-w-sm mx-auto">
                  이제 ZIPSA AI 집사가 당신의 라이프스타일에 딱 맞는 냥이를 찾아드릴게요.
                </p>

                {/* Summary */}
                <div className="bg-cream-100 border border-mist-dark rounded-xl p-4 text-left mb-8 space-y-2">
                  {[
                    ['🏠 주거환경', { apartment: '아파트/빌라', house: '단독주택', studio: '원룸', share: '셰어하우스' }[state.housingType ?? 'apartment'] ?? '-'],
                    ['👶 아이',       state.hasChildren ? '있음' : '없음'],
                    ['🤧 알레르기',   state.hasAllergy  ? '있음' : '없음'],
                    ['🌟 경험',       { none: '초보', some: '약간', experienced: '경험자' }[state.experience ?? 'none'] ?? '-'],
                    ['⚡ 에너지',     { calm: '얌전함', moderate: '보통', active: '활발함' }[state.preferredEnergy ?? 'calm'] ?? '-'],
                  ].map(([label, value]) => (
                    <div key={label as string} className="flex justify-between text-sm">
                      <span className="text-charcoal-500">{label}</span>
                      <span className="font-medium text-charcoal-800">{value}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleFinish}
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2.5 py-4 bg-amber-accent text-cream-50
                             rounded-xl font-semibold text-base hover:bg-amber-light transition-all
                             shadow-amber disabled:opacity-70"
                >
                  {submitting ? '저장 중...' : '나에게 맞는 냥이 만나러 가기'}
                  {!submitting && <ArrowRight className="w-4 h-4" />}
                </button>
              </MotionDiv>
            )}
          </AnimatePresence>

          {/* Navigation */}
          {step < TOTAL_STEPS && (
            <div className="flex gap-3 mt-8">
              {step > 1 && (
                <button
                  onClick={prev}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-mist-dark text-charcoal-600
                             hover:bg-cream-100 transition-all text-sm font-medium"
                >
                  <ArrowLeft className="w-4 h-4" />
                  이전
                </button>
              )}
              <button
                onClick={next}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-charcoal-800 text-cream-100
                           rounded-xl text-sm font-semibold hover:bg-charcoal-700 transition-all"
              >
                다음
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
