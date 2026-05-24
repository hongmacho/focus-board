import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { tasks } from '@/lib/db/schema'

export async function GET(request: NextRequest) {
  try {
    const allTasks = await db.select().from(tasks).all()
    return NextResponse.json({ success: true, data: allTasks })
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tasks' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, estimatedPomodoros = 1 } = body

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Title is required' },
        { status: 400 }
      )
    }

    const newTask = await db
      .insert(tasks)
      .values({
        title: title.trim(),
        estimatedPomodoros: Math.max(1, parseInt(estimatedPomodoros) || 1),
      })
      .returning()

    return NextResponse.json({ success: true, data: newTask[0] })
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create task' },
      { status: 500 }
    )
  }
}
