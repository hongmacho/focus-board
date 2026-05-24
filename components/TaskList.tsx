'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'

interface Task {
  id: number
  title: string
  status: 'todo' | 'in_progress' | 'done'
  estimatedPomodoros: number
  completedPomodoros: number
  createdAt: Date
}

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [newEstimate, setNewEstimate] = useState('1')
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks')
      const json = await response.json()
      if (json.success) {
        setTasks(json.data)
      }
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          estimatedPomodoros: parseInt(newEstimate) || 1,
        }),
      })
      const json = await response.json()
      if (json.success) {
        setTasks([...tasks, json.data])
        setNewTitle('')
        setNewEstimate('1')
      }
    } catch (error) {
      console.error('Error creating task:', error)
    }
  }

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      const json = await response.json()
      if (json.success) {
        setTasks(tasks.map((t) => (t.id === id ? json.data : t)))
      }
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const handleDeleteTask = async (id: number) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      })
      const json = await response.json()
      if (json.success) {
        setTasks(tasks.filter((t) => t.id !== id))
      }
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  const statusColors: Record<string, string> = {
    todo: 'bg-gray-200',
    in_progress: 'bg-blue-200',
    done: 'bg-green-200',
  }

  const statusLabels: Record<string, string> = {
    todo: 'To Do',
    in_progress: 'In Progress',
    done: 'Done',
  }

  return (
    <div className="flex flex-col gap-6">
      <Card className="p-6">
        <h2 className="mb-4 text-2xl font-bold">Add Task</h2>
        <form onSubmit={handleAddTask} className="flex flex-col gap-3">
          <div>
            <Label htmlFor="title" className="mb-1 block text-sm">
              Task Title
            </Label>
            <Input
              id="title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
          </div>
          <div>
            <Label htmlFor="estimate" className="mb-1 block text-sm">
              Estimated Pomodoros
            </Label>
            <Input
              id="estimate"
              type="number"
              min="1"
              value={newEstimate}
              onChange={(e) => setNewEstimate(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Add Task
          </Button>
        </form>
      </Card>

      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">Tasks</h2>
        {loading ? (
          <p className="text-gray-500">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Add one to get started!</p>
        ) : (
          tasks.map((task) => (
            <Card key={task.id} className="flex items-center justify-between p-4">
              <div className="flex-1">
                <h3 className="font-semibold">{task.title}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <Badge className={statusColors[task.status]}>
                    {statusLabels[task.status]}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {task.completedPomodoros}/{task.estimatedPomodoros} pomodoros
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const statuses: Array<'todo' | 'in_progress' | 'done'> = [
                      'todo',
                      'in_progress',
                      'done',
                    ]
                    const currentIndex = statuses.indexOf(
                      task.status as 'todo' | 'in_progress' | 'done'
                    )
                    const nextStatus = statuses[(currentIndex + 1) % 3]
                    handleStatusChange(task.id, nextStatus)
                  }}
                >
                  Next
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
