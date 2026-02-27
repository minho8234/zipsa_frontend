'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Upload, Sparkles, Download, Share2, RefreshCw, ArrowRight, X, Heart } from 'lucide-react'
import { Navbar } from '@/components/ui/Navbar'
import { MemeResult } from '@/types'
import Link from 'next/link'

const MotionDiv = motion.div as any

/* ── Mood options ────────────────────────────────── */
const catMoods = [
  { id: 'bored',    label: '무관심',   emoji: '😒', desc: '존재 자체를 부정당함' },
  { id: 'judge',   label: '판단중',   emoji: '🧐', desc: '위아래로 훑어보는 중' },
  { id: 'dramatic',label: '극적',     emoji: '😱', desc: '과장된 실망과 분노' },
  { id: 'royalty', label: '도도함',   emoji: '👑', desc: '고귀한 존재의 관용' },
]

/* ── Mock meme texts ─────────────────────────────── */
const mockMemes: Record<string, string[]> = {
  bored:    [
    '...그래서 뭐? 나한테 뭘 원하는 거야.',
    '아, 또 카메라야. 피곤해.',
    '존재감 좀 줄여. 나 바빠.',
  ],
  judge:    [
    '오늘 밥은 제때 줄 것 같긴 한데... 두고 봐.',
    '흠. 너의 오늘 하루를 평가해줄게. 실망.',
    '저 눈빛... 믿어도 될까. 일단 의심 중.',
  ],
  dramatic: [
    '이게... 내가 원하던 삶이 아니야... (한숨)',
    '내 하루가 이 사진 한 장에 담기다니. 비극이야.',
    '왜 나를 이렇게 작은 공간에 가두는 거야! 드라마 같아.',
  ],
  royalty:  [
    '좋아. 오늘은 네가 짧게 만져도 된다는 허락을 내리노라.',
    '이 자리에 앉아있어 주는 것만으로도 감사히 여겨라.',
    '너희의 섬김, 기꺼이 받아들이겠어. 일단.',
  ],
}

const hashtags = [
  ['#냥스타그램', '#고양이짤', '#집사일상'],
  ['#냥심번역기', '#ZIPSA', '#고양이속마음'],
  ['#냥이있는집', '#고양이가지배한다', '#도도한냥이'],
]

export default function MemePage() {
  const [step,       setStep]       = useState<'upload' | 'mood' | 'result'>('upload')
  const [image,      setImage]      = useState<string | null>(null)
  const [fileName,   setFileName]   = useState('')
  const [mood,       setMood]       = useState<string>('bored')
  const [loading,    setLoading]    = useState(false)
  const [result,     setResult]     = useState<MemeResult | null>(null)
  const [dragOver,   setDragOver]   = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  /* ── File handling ─────────────────────────────── */
  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setImage(url)
    setFileName(file.name)
    setStep('mood')
  }, [])

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  /* ── Generate meme ─────────────────────────────── */
  const generateMeme = async () => {
    setLoading(true)
    setStep('result')

    // Simulate API call
    await new Promise(r => setTimeout(r, 2200))

    const texts = mockMemes[mood]
    const text = texts[Math.floor(Math.random() * texts.length)]
    const tags = hashtags[Math.floor(Math.random() * hashtags.length)]
    const selectedMood = catMoods.find(m => m.id === mood)!

    setResult({
      imageUrl:   image!,
      memeText:   text,
      catMood:    selectedMood.label,
      catEmotion: selectedMood.emoji,
      hashtags:   tags,
    })
    setLoading(false)
  }

  /* ── Reset ─────────────────────────────────────── */
  const reset = () => {
    setStep('upload')
    setImage(null)
    setResult(null)
    setMood('bored')
  }

  return (
    <div className="min-h-dvh bg-cream-50">
      <Navbar />

      <main className="pt-24 pb-20 px-4">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <MotionDiv
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D5EBF5]/50 border border-[#A8D4E8]/40 text-sm text-[#1E7FA8] mb-6">
              <Camera className="w-3.5 h-3.5" />
              건방진 냥심 번역기
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-charcoal-800 mb-4 leading-tight">
              우리 냥이의<br/>
              <span className="italic text-amber-accent">속마음</span>을 번역해드려요
            </h1>
            <p className="text-charcoal-500">
              사진을 올리면 AI가 고양이의 도도한 속마음을 번역하고
              <br className="hidden sm:block" />
              공유용 짤을 만들어드려요
            </p>
          </MotionDiv>

          {/* Progress steps */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {(['upload', 'mood', 'result'] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                  step === s
                    ? 'bg-charcoal-800 text-cream-100'
                    : i < ['upload','mood','result'].indexOf(step)
                      ? 'bg-amber-accent text-cream-100'
                      : 'bg-mist text-charcoal-400'
                }`}>
                  {i < ['upload','mood','result'].indexOf(step) ? '✓' : i + 1}
                </div>
                <span className={`text-xs ${step === s ? 'text-charcoal-800 font-medium' : 'text-charcoal-400'}`}>
                  {['사진 업로드', '무드 선택', '번역 완료'][i]}
                </span>
                {i < 2 && <div className="w-6 h-px bg-mist-dark mx-1" />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">

            {/* ── Step 1: Upload ─────────────────────────── */}
            {step === 'upload' && (
              <MotionDiv
                key="upload"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
                />
                <div
                  onClick={() => fileRef.current?.click()}
                  onDrop={onDrop}
                  onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  className={`relative border-2 border-dashed rounded-xl3 p-16 text-center cursor-pointer
                              transition-all duration-200 ${
                    dragOver
                      ? 'border-amber-accent bg-amber-warm/10'
                      : 'border-mist-dark hover:border-charcoal-400 hover:bg-cream-100'
                  }`}
                >
                  <div className="text-6xl mb-4 animate-float">🐱</div>
                  <h3 className="font-serif-kr text-lg font-semibold text-charcoal-800 mb-2">
                    냥이 사진을 올려주세요
                  </h3>
                  <p className="text-sm text-charcoal-400 mb-6">
                    표정, 자세, 상황이 잘 보이는 사진이 좋아요
                    <br />
                    JPG, PNG, WEBP · 최대 10MB
                  </p>
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-charcoal-800 text-cream-100 rounded-xl text-sm font-medium">
                    <Upload className="w-4 h-4" />
                    파일 선택
                  </div>
                </div>

                {/* Sample gallery */}
                <div className="mt-6 text-center">
                  <p className="text-xs text-charcoal-400 mb-3">예시로 먼저 체험해보기</p>
                  <div className="flex justify-center gap-2">
                    {['😸', '😒', '🙄', '😤'].map((emoji, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          // Use placeholder for demo
                          setImage(`https://placecats.com/300/300?v=${i}`)
                          setFileName('sample.jpg')
                          setStep('mood')
                        }}
                        className="w-16 h-16 rounded-xl bg-mist flex items-center justify-center text-2xl
                                   hover:bg-mist-dark hover:scale-105 transition-all"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </MotionDiv>
            )}

            {/* ── Step 2: Mood ─────────────────────────────── */}
            {step === 'mood' && (
              <MotionDiv
                key="mood"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Preview + filename */}
                <div className="flex items-center gap-3 p-3 bg-cream-100 border border-mist-dark rounded-xl mb-6">
                  {image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image} alt="업로드된 냥이" className="w-14 h-14 rounded-lg object-cover" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal-800 truncate">{fileName}</p>
                    <p className="text-xs text-charcoal-400">사진 업로드 완료</p>
                  </div>
                  <button onClick={reset} className="p-1.5 rounded-lg hover:bg-mist transition-all">
                    <X className="w-4 h-4 text-charcoal-400" />
                  </button>
                </div>

                <h3 className="font-serif-kr text-lg font-semibold text-charcoal-800 mb-4">
                  어떤 무드로 번역할까요?
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {catMoods.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setMood(m.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        mood === m.id
                          ? 'border-charcoal-800 bg-charcoal-800 text-cream-100'
                          : 'border-mist-dark bg-cream-100 hover:border-charcoal-400'
                      }`}
                    >
                      <div className="text-2xl mb-2">{m.emoji}</div>
                      <div className={`font-medium text-sm ${mood === m.id ? 'text-cream-100' : 'text-charcoal-800'}`}>{m.label}</div>
                      <div className={`text-xs mt-0.5 ${mood === m.id ? 'text-cream-300/70' : 'text-charcoal-400'}`}>{m.desc}</div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={generateMeme}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-charcoal-800 text-cream-100
                             rounded-xl font-semibold hover:bg-charcoal-700 transition-all
                             shadow-card hover:-translate-y-0.5"
                >
                  <Sparkles className="w-4 h-4" />
                  냥심 번역 시작!
                </button>
              </MotionDiv>
            )}

            {/* ── Step 3: Result ───────────────────────────── */}
            {step === 'result' && (
              <MotionDiv
                key="result"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {loading ? (
                  /* Loading state */
                  <div className="text-center py-16">
                    <div className="text-5xl mb-4 animate-bounce">🧠</div>
                    <h3 className="font-serif-kr text-lg font-semibold text-charcoal-800 mb-2">냥이의 속마음 분석 중...</h3>
                    <p className="text-sm text-charcoal-400">표정과 자세를 AI가 분석하고 있어요</p>
                    <div className="flex justify-center gap-1.5 mt-6">
                      {[0,1,2,3].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full bg-amber-accent animate-bounce"
                          style={{ animationDelay: `${i * 150}ms` }} />
                      ))}
                    </div>
                  </div>
                ) : result && (
                  /* Meme result — Polaroid style */
                  <MotionDiv initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>

                    {/* Polaroid card */}
                    <div className="bg-cream-50 p-4 pb-6 rounded-xl shadow-card-lg border border-mist-dark max-w-sm mx-auto rotate-1 hover:rotate-0 transition-transform">
                      {/* Image */}
                      <div className="aspect-square rounded-lg overflow-hidden bg-mist mb-4 relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={result.imageUrl} alt="" className="w-full h-full object-cover" />
                        {/* Mood badge */}
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-charcoal-800/70 text-cream-100 text-xs backdrop-blur-sm">
                          {result.catEmotion} {result.catMood} 모드
                        </div>
                      </div>

                      {/* Meme text */}
                      <div className="text-center">
                        <p className="font-serif-kr text-base font-semibold text-charcoal-800 leading-relaxed mb-2">
                          "{result.memeText}"
                        </p>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {result.hashtags.map(tag => (
                            <span key={tag} className="text-xs text-amber-accent font-medium">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center gap-2 py-3 bg-cream-100 border border-mist-dark rounded-xl text-sm text-charcoal-700 hover:bg-cream-200 transition-all font-medium">
                        <Download className="w-4 h-4" />
                        이미지 저장
                      </button>
                      <button className="flex items-center justify-center gap-2 py-3 bg-cream-100 border border-mist-dark rounded-xl text-sm text-charcoal-700 hover:bg-cream-200 transition-all font-medium">
                        <Share2 className="w-4 h-4" />
                        공유하기
                      </button>
                    </div>

                    {/* Profile CTA */}
                    <div className="mt-4 p-4 bg-charcoal-800 rounded-xl">
                      <p className="text-sm font-medium text-cream-100 mb-1">이 건방진 냥이를 내 프로필에 등록할까요?</p>
                      <p className="text-xs text-cream-300/60 mb-3">밈 텍스트와 사진이 함께 저장돼요</p>
                      <Link href="/onboarding"
                        className="flex items-center justify-center gap-2 py-2.5 bg-amber-accent text-cream-50 rounded-lg text-sm font-medium hover:bg-amber-light transition-all">
                        <Heart className="w-3.5 h-3.5" />
                        내 냥이로 등록하기 (1-Click)
                      </Link>
                    </div>

                    <button
                      onClick={reset}
                      className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 text-sm text-charcoal-500 hover:text-charcoal-800 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      다른 사진으로 다시 해보기
                    </button>
                  </MotionDiv>
                )}
              </MotionDiv>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
