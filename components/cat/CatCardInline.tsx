'use client'

import { AbandonedCat, BreedRecommendCat, BaseCatCard } from '@/types'
import { MapPin, Phone, Heart, Star, Zap, Scissors } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

type CatCardProps = {
  cat: AbandonedCat | BreedRecommendCat
  compact?: boolean
}

export function CatCardInline({ cat, compact = false }: CatCardProps) {
  const [favorited, setFavorited] = useState(false)
  const isAbandoned = cat.source === 'abandoned'

  return (
    <div className="cat-card bg-cream-50 border border-mist-dark rounded-xl overflow-hidden shadow-card cursor-pointer">
      {/* Image placeholder */}
      <div className="relative h-36 bg-gradient-to-br from-mist to-cream-300 overflow-hidden">
        {cat.imageUrl ? (
          <Image src={cat.imageUrl} alt={cat.name} fill className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-30 select-none">
            🐱
          </div>
        )}

        {/* Source badge */}
        <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium backdrop-blur-sm ${
          isAbandoned
            ? 'bg-amber-warm/80 text-charcoal-800'
            : 'bg-[#E8D5F5]/80 text-[#6B3FA0]'
        }`}>
          {isAbandoned ? '🏠 유기묘' : '✨ 추천'}
        </div>

        {/* Favorite button */}
        <button
          onClick={e => { e.stopPropagation(); setFavorited(v => !v) }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-cream-50/80 backdrop-blur-sm
                     flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart className={`w-3.5 h-3.5 transition-colors ${favorited ? 'fill-red-500 text-red-500' : 'text-charcoal-400'}`} />
        </button>

        {/* Match score */}
        {cat.source === 'breed_recommend' && cat.matchScore && (
          <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-charcoal-800/70 text-cream-100 text-xs font-medium backdrop-blur-sm">
            {cat.matchScore}% 매칭
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div>
            <h3 className="font-serif-kr font-semibold text-sm text-charcoal-800">{cat.name}</h3>
            {isAbandoned
              ? <p className="text-xs text-charcoal-400 mt-0.5">{(cat as AbandonedCat).age} · {(cat as AbandonedCat).gender === 'M' ? '수컷' : '암컷'}</p>
              : <p className="text-xs text-charcoal-400 mt-0.5">{(cat as BreedRecommendCat).breedKo}</p>
            }
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {cat.tags.slice(0, 3).map(tag => (
            <span key={tag} className="px-2 py-0.5 bg-mist rounded-full text-xs text-charcoal-600">
              {tag}
            </span>
          ))}
        </div>

        <p className="text-xs text-charcoal-500 leading-relaxed line-clamp-2">{cat.summary}</p>

        {/* Abandoned-specific info */}
        {isAbandoned && (
          <div className="mt-2 flex items-center gap-1.5 text-xs text-charcoal-400">
            <MapPin className="w-3 h-3" />
            <span className="truncate">{(cat as AbandonedCat).shelterName}</span>
          </div>
        )}

        {/* Breed stats */}
        {cat.source === 'breed_recommend' && (
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <StatBar label="에너지" value={(cat as BreedRecommendCat).energyLevel} icon={<Zap className="w-2.5 h-2.5" />} />
            <StatBar label="털빠짐" value={(cat as BreedRecommendCat).sheddingLevel} icon={<Star className="w-2.5 h-2.5" />} />
            <StatBar label="그루밍" value={(cat as BreedRecommendCat).groomingNeeds} icon={<Scissors className="w-2.5 h-2.5" />} />
          </div>
        )}
      </div>
    </div>
  )
}

function StatBar({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-0.5 text-charcoal-400 mb-1">
        {icon}
        <span className="text-[10px]">{label}</span>
      </div>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i <= value ? 'bg-amber-accent' : 'bg-mist-dark'}`} />
        ))}
      </div>
    </div>
  )
}
