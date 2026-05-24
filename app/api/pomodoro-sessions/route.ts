import { db } from '@/lib/db'
import { pomodoroSessions, tasks } from '@/lib/db/schema'
import { eq, sql } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const sessions = await db.select().from(pomodoroSessions).orderBy(pomodoroSessions.completedAt)
    return NextResponse.json(sessions)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { taskId, type, durationMinutes } = body
    if (!type || !durationMinutes) {
      return NextResponse.json({ error: 'type and durationMinutes are required' }, { status: 400 })
    }
    const result = await db.insert(pomodoroSessions).values({ taskId, type, durationMinutes }).returning()
    if (taskId && type === 'focus') {
      await db.update(tasks)
        .set({ completedPomodoros: sql`${tasks.completedPomodoros} + 1` })
        .where(eq(tasks.id, taskId))
    }
    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 })
  }
}
