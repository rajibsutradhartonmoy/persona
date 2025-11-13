import { Task } from '@/types'
import { Checkbox } from '@/components/ui/checkbox'
import { format } from 'date-fns'
import { Calendar, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TaskItemProps {
  task: Task
  onToggle: (taskId: string, completed: boolean) => void
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  const isCompleted = task.status === 'completed'
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !isCompleted

  const priorityColors = {
    low: 'text-blue-500',
    medium: 'text-yellow-500',
    high: 'text-red-500',
  }

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent transition-colors">
      <div className="pt-1">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={(e) => onToggle(task.id, e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            'text-sm font-medium',
            isCompleted && 'line-through text-muted-foreground'
          )}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
        )}
        <div className="flex items-center gap-3 mt-2">
          {task.dueDate && (
            <div
              className={cn(
                'flex items-center gap-1 text-xs',
                isOverdue ? 'text-red-500' : 'text-muted-foreground'
              )}
            >
              <Calendar className="h-3 w-3" />
              {format(new Date(task.dueDate), 'MMM d, yyyy')}
            </div>
          )}
          <div className={cn('text-xs font-medium', priorityColors[task.priority])}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </div>
        </div>
      </div>

      {isOverdue && <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />}
    </div>
  )
}
