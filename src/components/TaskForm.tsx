import { useState } from 'react'
import type { Task } from '../types'

interface Props {
  date: string
  editTask?: Task
  onSubmit: (task: Omit<Task, 'id'> & { id?: string }) => void
  onCancel: () => void
}

export function TaskForm({ date, editTask, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(editTask?.title ?? '')
  const [description, setDescription] = useState(editTask?.description ?? '')
  const [reminderTime, setReminderTime] = useState(editTask?.reminderTime ?? '')
  const [countdownTarget, setCountdownTarget] = useState(
    editTask?.countdownTarget ?? ''
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({
      id: editTask?.id,
      date,
      title: title.trim(),
      description: description.trim(),
      reminderTime: reminderTime || undefined,
      countdownTarget: countdownTarget || undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        className="w-full border rounded-lg px-3 py-2 text-sm"
        placeholder="任务标题"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
      />
      <textarea
        className="w-full border rounded-lg px-3 py-2 text-sm resize-none"
        placeholder="任务描述（可选）"
        rows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="flex gap-2">
        <div className="flex-1">
          <label className="text-xs text-gray-500 block mb-1">时钟提醒</label>
          <input
            type="datetime-local"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <label className="text-xs text-gray-500 block mb-1">倒计时目标</label>
          <input
            type="datetime-local"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            value={countdownTarget}
            onChange={(e) => setCountdownTarget(e.target.value)}
          />
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-1.5 text-sm rounded-lg border hover:bg-gray-50 cursor-pointer"
        >
          取消
        </button>
        <button
          type="submit"
          className="px-4 py-1.5 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
        >
          {editTask ? '保存' : '添加'}
        </button>
      </div>
    </form>
  )
}
