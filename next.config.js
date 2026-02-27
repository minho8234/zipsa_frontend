/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },  // Google
      { protocol: 'https', hostname: 'k.kakaocdn.net' },              // Kakao
      { protocol: 'https', hostname: 'phinf.pstatic.net' },           // Naver
      { protocol: 'https', hostname: 'placecats.com' },               // Dev placeholder
      { protocol: 'https', hostname: '*.amazonaws.com' },             // S3 (future)
    ],
  },
  experimental: {
    serverActions: { allowedOrigins: ['localhost:3000'] },
  },
}

module.exports = nextConfig
