import type { Metadata, Viewport } from 'next'
import '../styles/globals.css'
import { AuthProvider } from '@/components/ui/AuthProvider'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: {
    default:  'ZIPSA — 나만의 냥이 집사 AI',
    template: '%s | ZIPSA',
  },
  description: '고양이 입양부터 품종 추천까지, AI 집사 ZIPSA가 함께합니다.',
  keywords:   ['고양이', '입양', '품종추천', '유기묘', '냥이', 'AI'],
  authors:    [{ name: 'ZIPSA Team' }],
  openGraph: {
    type:        'website',
    locale:      'ko_KR',
    url:         'https://zipsa.app',
    siteName:    'ZIPSA',
    title:       'ZIPSA — 나만의 냥이 집사 AI',
    description: '고양이 입양부터 품종 추천까지, AI 집사 ZIPSA가 함께합니다.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card:  'summary_large_image',
    title: 'ZIPSA — 나만의 냥이 집사 AI',
  },
  icons: {
    icon:  '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#FDF8EC',
  initialScale: 1,
  width: 'device-width',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-cream-50 text-charcoal-800 antialiased">
        <AuthProvider>
          {children}
          <Toaster
            position="bottom-center"
            toastOptions={{
              style: {
                background:   '#2D2B27',
                color:        '#FDF8EC',
                borderRadius: '0.75rem',
                fontFamily:   'Pretendard, sans-serif',
                fontSize:     '0.875rem',
                padding:      '0.75rem 1.25rem',
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  )
}
