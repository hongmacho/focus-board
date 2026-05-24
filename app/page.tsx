'use client'

import { PomodoroTimer } from '@/components/PomodoroTimer'
import { TaskList } from '@/components/TaskList'
import { StatsCard } from '@/components/StatsCard'

export default function Home() {
  const handleSessionComplete = async (
    mode: 'focus' | 'short_break' | 'long_break',
    duration: number
  ) => {
    try {
      await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: mode,
          durationMinutes: Math.ceil(duration / 60),
        }),
      })
    } catch (error) {
      console.error('Error recording session:', error)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">Focus Board</h1>
          <p className="mt-2 text-gray-600">
            Pomodoro Timer + Task Management + Productivity Stats
          </p>
        </div>

        <StatsCard />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <PomodoroTimer onSessionComplete={handleSessionComplete} />
          </div>
          <div className="lg:col-span-2">
            <TaskList />
          </div>
        </div>
      </div>
    </main>
  )
}
