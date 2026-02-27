import { AuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import KakaoProvider  from 'next-auth/providers/kakao'
import NaverProvider  from 'next-auth/providers/naver'

export const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID     ?? 'placeholder',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? 'placeholder',
    }),
    KakaoProvider({
      clientId:     process.env.KAKAO_CLIENT_ID     ?? 'placeholder',
      clientSecret: process.env.KAKAO_CLIENT_SECRET ?? 'placeholder',
    }),
    NaverProvider({
      clientId:     process.env.NAVER_CLIENT_ID     ?? 'placeholder',
      clientSecret: process.env.NAVER_CLIENT_SECRET ?? 'placeholder',
    }),
  ],

  pages: {
    signIn: '/auth/signin',
  },

  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.provider   = account.provider
        token.providerId = account.providerAccountId
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id       = token.sub
        ;(session.user as any).provider = token.provider
      }
      return session
    },
    async signIn() {
      return true
    },
  },

  session: {
    strategy: 'jwt',
    maxAge:   30 * 24 * 60 * 60,
  },

  secret: process.env.NEXTAUTH_SECRET ?? 'dev-secret-change-in-production',
}
