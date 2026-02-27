# ZIPSA Frontend — Next.js 14

> ZIPSA Phase 2: 회원가입 기반의 개인화 서비스 & UI/UX

## 🚀 시작하기

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 설정
cp .env.example .env.local
# → .env.local 파일에서 OAuth 키 및 FastAPI URL 입력

# 3. 개발 서버 실행
npm run dev
# → http://localhost:3000 접속
```

## 📁 프로젝트 구조

```
zipsa/
├── app/
│   ├── layout.tsx              # Root Layout (Auth Provider + Toaster)
│   ├── page.tsx                # 랜딩 페이지
│   ├── chat/
│   │   └── page.tsx            # AI 채팅 인터페이스
│   ├── meme/
│   │   └── page.tsx            # 냥심 번역기 (바이럴 페이지)
│   ├── onboarding/
│   │   └── page.tsx            # 신규 유저 온보딩 (5단계)
│   ├── auth/
│   │   └── signin/page.tsx     # 소셜 로그인 페이지
│   └── api/
│       ├── auth/[...nextauth]/ # NextAuth 핸들러
│       └── chat/               # FastAPI 프록시 + SSE 스트리밍
├── components/
│   ├── ui/
│   │   ├── Navbar.tsx          # 상단 네비게이션
│   │   └── AuthProvider.tsx    # SessionProvider 래퍼
│   └── cat/
│       └── CatCardInline.tsx   # 채팅 내 고양이 카드
├── lib/
│   ├── api.ts                  # Axios API 클라이언트
│   └── store.ts                # Zustand 상태 관리
├── types/
│   └── index.ts                # TypeScript 타입 정의
└── styles/
    └── globals.css             # 글로벌 스타일 + 폰트
```

## 🎨 디자인 시스템

| 항목 | 값 |
|------|-----|
| 배경 | `#FEFCF7` (cream-50) |
| 텍스트 | `#1C1A17` (charcoal-800) |
| 포인트 | `#D4830A` (amber-accent) |
| 보조 배경 | `#EDE8DF` (mist) |
| Display Font | Playfair Display / Noto Serif KR |
| Body Font | Pretendard |

## 📡 FastAPI 연동

`app/api/chat/route.ts`가 Next.js ↔ FastAPI 사이의 프록시 역할을 합니다.

```
Next.js (3000) → /api/chat → FastAPI (8000) → LangServe → LangGraph
```

FastAPI 엔드포인트:
- `POST /api/chat/invoke` — 일반 응답
- `POST /api/chat/stream` — SSE 스트리밍 응답

## 🔐 OAuth 설정

### Google
1. [Google Cloud Console](https://console.cloud.google.com) → OAuth 2.0 클라이언트 생성
2. 승인된 리디렉션 URI: `http://localhost:3000/api/auth/callback/google`

### Kakao
1. [Kakao Developers](https://developers.kakao.com) → 앱 생성
2. Redirect URI: `http://localhost:3000/api/auth/callback/kakao`

### Naver
1. [Naver Developers](https://developers.naver.com) → 애플리케이션 등록
2. Callback URL: `http://localhost:3000/api/auth/callback/naver`

## 🗺️ 페이지 라우팅

| Route | 설명 |
|-------|------|
| `/` | 랜딩 페이지 |
| `/chat` | AI 집사 채팅 |
| `/meme` | 냥심 번역기 (바이럴) |
| `/onboarding` | 신규 유저 온보딩 |
| `/auth/signin` | 소셜 로그인 |
| `/profile` | 유저 프로필 (TBD) |

## 🚢 배포 (OCI)

```bash
# Docker 이미지 빌드 (ARM64용)
docker buildx build --platform linux/arm64 -t zipsa-frontend .

# OCI로 푸시 및 배포
# → GitHub Actions CI/CD로 자동화 예정 (Phase 3)
```

## 🔗 Phase 2 로드맵 연동

- [x] Next.js App Router 기반 구조
- [x] NextAuth.js SSO (Google/Kakao/Naver)
- [x] 온보딩 UI (5단계 프로필 수집)
- [x] CatCard 공통 컴포넌트 (Abandoned/Recommend)
- [x] 채팅 세션 사이드바
- [x] 냥심 번역기 독립 페이지 (/meme)
- [x] FastAPI 프록시 + SSE 스트리밍
- [x] Zustand 상태 관리
- [ ] 채팅 히스토리 MongoDB 연동
- [ ] UserCat 프로필 등록
- [ ] 1-Click 냥이 등록 (Meme → UserCat)
