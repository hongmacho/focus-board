'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'

interface Stats {
  today: number
  thisWeek: number
  totalFocusMinutes: number
}

export function StatsCard() {
  const [stats, setStats] = useState<Stats>({
    today: 0,
    thisWeek: 0,
    totalFocusMinutes: 0,
  })
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/sessions')
      const json = await response.json()
      if (json.success) {
        setStats(json.data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
    const interval = setInterval(fetchStats, 5000) // Refresh every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const hours = Math.floor(stats.totalFocusMinutes / 60)
  const minutes = stats.totalFocusMinutes % 60

  return (
    <div className="grid grid-cols-3 gap-4">
      <Card className="flex flex-col items-center justify-center p-6 text-center">
        <div className="text-3xl font-bold text-blue-600">{stats.today}</div>
        <div className="mt-2 text-sm font-medium text-gray-600">
          Today's Pomodoros
        </div>
      </Card>

      <Card className="flex flex-col items-center justify-center p-6 text-center">
        <div className="text-3xl font-bold text-green-600">{stats.thisWeek}</div>
        <div className="mt-2 text-sm font-medium text-gray-600">
          This Week's Pomodoros
        </div>
      </Card>

      <Card className="flex flex-col items-center justify-center p-6 text-center">
        <div className="text-3xl font-bold text-orange-600">
          {hours}h {minutes}m
        </div>
        <div className="mt-2 text-sm font-medium text-gray-600">
          Total Focus Time
        </div>
      </Card>
    </div>
  )
}
