'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

type TimerMode = 'focus' | 'short_break' | 'long_break'

const DURATIONS: Record<TimerMode, number> = {
  focus: 25 * 60,
  short_break: 5 * 60,
  long_break: 15 * 60,
}

interface PomodoroTimerProps {
  onSessionComplete?: (mode: TimerMode, duration: number) => void
}

export function PomodoroTimer({ onSessionComplete }: PomodoroTimerProps) {
  const [mode, setMode] = useState<TimerMode>('focus')
  const [timeLeft, setTimeLeft] = useState(DURATIONS.focus)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      // Session completed
      setIsRunning(false)
      
      if (onSessionComplete) {
        onSessionComplete(mode, DURATIONS[mode])
      }

      // Auto-advance to next mode
      if (mode === 'focus') {
        if (sessionsCompleted % 4 === 3) {
          setMode('long_break')
          setTimeLeft(DURATIONS.long_break)
        } else {
          setMode('short_break')
          setTimeLeft(DURATIONS.short_break)
        }
      } else {
        setMode('focus')
        setTimeLeft(DURATIONS.focus)
        if (mode === 'short_break') {
          setSessionsCompleted((prev) => prev + 1)
        }
      }

      // Play notification sound
      const audio = new Audio('/notification.mp3')
      audio.play().catch(() => {
        console.log('Could not play notification sound')
      })
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, timeLeft, mode, sessionsCompleted, onSessionComplete])

  const handleStart = () => setIsRunning(true)
  const handlePause = () => setIsRunning(false)
  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(DURATIONS[mode])
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const modeLabels: Record<TimerMode, string> = {
    focus: 'Focus',
    short_break: 'Short Break',
    long_break: 'Long Break',
  }

  const modeColors: Record<TimerMode, string> = {
    focus: 'bg-blue-500',
    short_break: 'bg-green-500',
    long_break: 'bg-orange-500',
  }

  const progress = ((DURATIONS[mode] - timeLeft) / DURATIONS[mode]) * 100

  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
      <Badge variant="secondary" className="text-sm">
        {modeLabels[mode]}
      </Badge>

      <div className="text-6xl font-bold text-gray-900">
        {formatTime(timeLeft)}
      </div>

      <div className="w-full max-w-xs">
        <Progress value={progress} className={`h-3 ${modeColors[mode]}`} />
      </div>

      <div className="flex gap-2">
        <Button
          onClick={handleStart}
          disabled={isRunning}
          variant="default"
          className="min-w-24"
        >
          Start
        </Button>
        <Button
          onClick={handlePause}
          disabled={!isRunning}
          variant="outline"
          className="min-w-24"
        >
          Pause
        </Button>
        <Button
          onClick={handleReset}
          variant="outline"
          className="min-w-24"
        >
          Reset
        </Button>
      </div>

      <div className="text-sm text-gray-500">
        Sessions completed: {sessionsCompleted}
      </div>
    </div>
  )
}
