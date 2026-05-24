import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { pomodoroSessions } from '@/lib/db/schema'
import { and, gte, lt } from 'drizzle-orm'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { taskId, type, durationMinutes } = body

    if (!type || !['focus', 'short_break', 'long_break'].includes(type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid session type' },
        { status: 400 }
      )
    }

    if (typeof durationMinutes !== 'number' || durationMinutes <= 0) {
      return NextResponse.json(
        { success: false, error: 'Invalid duration' },
        { status: 400 }
      )
    }

    const newSession = await db
      .insert(pomodoroSessions)
      .values({
        taskId: taskId || null,
        type,
        durationMinutes,
      })
      .returning()

    return NextResponse.json({ success: true, data: newSession[0] })
  } catch (error) {
    console.error('Error creating session:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create session' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const now = new Date()
    const todayStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    )
    const todayEnd = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1
    )

    const weekStart = new Date(now)
    weekStart.setDate(now.getDate() - now.getDay())
    weekStart.setHours(0, 0, 0, 0)

    // Get today's sessions
    const todaySessions = await db
      .select()
      .from(pomodoroSessions)
      .where(
        and(
          gte(pomodoroSessions.completedAt, todayStart),
          lt(pomodoroSessions.completedAt, todayEnd)
        )
      )
      .all()

    // Get this week's sessions
    const weekSessions = await db
      .select()
      .from(pomodoroSessions)
      .where(
        and(
          gte(pomodoroSessions.completedAt, weekStart),
          lt(pomodoroSessions.completedAt, todayEnd)
        )
      )
      .all()

    const todayFocusSessions = todaySessions.filter(
      (s) => s.type === 'focus'
    ).length
    const weekFocusSessions = weekSessions.filter(
      (s) => s.type === 'focus'
    ).length
    const totalFocusMinutes = weekSessions
      .filter((s) => s.type === 'focus')
      .reduce((sum, s) => sum + s.durationMinutes, 0)

    return NextResponse.json({
      success: true,
      data: {
        today: todayFocusSessions,
        thisWeek: weekFocusSessions,
        totalFocusMinutes,
      },
    })
  } catch (error) {
    console.error('Error fetching sessions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch sessions' },
      { status: 500 }
    )
  }
}
