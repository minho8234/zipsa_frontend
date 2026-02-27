import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

const FASTAPI_BASE = process.env.FASTAPI_BASE_URL ?? 'http://localhost:8000'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const body    = await req.json()

    const { message, sessionId } = body

    if (!message?.trim()) {
      return NextResponse.json({ success: false, message: '메시지를 입력해주세요.' }, { status: 400 })
    }

    // Forward to FastAPI LangServe endpoint
    const response = await fetch(`${FASTAPI_BASE}/api/chat/invoke`, {
      method:  'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(session ? { 'X-User-ID': (session.user as any).id } : {}),
      },
      body: JSON.stringify({
        input: {
          message,
          session_id: sessionId,
          user_id:    session ? (session.user as any).id : null,
        },
      }),
    })

    if (!response.ok) {
      throw new Error(`FastAPI error: ${response.status}`)
    }

    const data = await response.json()

    return NextResponse.json({
      success:   true,
      sessionId: data.output?.session_id ?? sessionId,
      message: {
        id:        `ai-${Date.now()}`,
        role:      'assistant',
        content:   data.output?.message ?? data.output,
        agentType: data.output?.agent_type ?? 'router',
        catCards:  data.output?.cat_cards ?? [],
        timestamp: new Date().toISOString(),
      },
    })

  } catch (error) {
    console.error('[Chat API Error]', error)
    return NextResponse.json(
      { success: false, message: 'AI 서버와 통신 중 오류가 발생했어요.' },
      { status: 500 }
    )
  }
}

/* ── SSE Streaming endpoint ─────────────────────── */
export async function GET(req: NextRequest) {
  const session  = await getServerSession(authOptions)
  const message  = req.nextUrl.searchParams.get('message')
  const sessionId = req.nextUrl.searchParams.get('sessionId')

  if (!message) {
    return new NextResponse('Missing message', { status: 400 })
  }

  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const response = await fetch(`${FASTAPI_BASE}/api/chat/stream`, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            input: { message, session_id: sessionId },
          }),
        })

        const reader = response.body?.getReader()
        if (!reader) throw new Error('No stream')

        while (true) {
          const { done, value } = await reader.read()
          if (done) {
            controller.enqueue(encoder.encode('data: [DONE]\n\n'))
            controller.close()
            break
          }
          controller.enqueue(value)
        }
      } catch (err) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: 'Stream error' })}\n\n`)
        )
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type':  'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection':    'keep-alive',
    },
  })
}
