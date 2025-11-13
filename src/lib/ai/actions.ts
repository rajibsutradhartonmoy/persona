import { AIAction } from '@/types'

export function parseAIActions(content: string): AIAction[] {
  const actions: AIAction[] = []

  // Parse TASK actions: [TASK: title | priority: low/medium/high | due: YYYY-MM-DD (optional)]
  const taskRegex = /\[TASK:\s*([^\]|]+)(?:\s*\|\s*priority:\s*(low|medium|high))?(?:\s*\|\s*due:\s*(\d{4}-\d{2}-\d{2}))?\]/gi
  let match

  while ((match = taskRegex.exec(content)) !== null) {
    actions.push({
      type: 'task',
      data: {
        title: match[1].trim(),
        priority: (match[2]?.toLowerCase() as 'low' | 'medium' | 'high') || 'medium',
        date: match[3] || undefined,
      },
    })
  }

  // Parse CALENDAR actions: [CALENDAR: title | date: YYYY-MM-DD | time: HH:MM]
  const calendarRegex = /\[CALENDAR:\s*([^\]|]+)(?:\s*\|\s*date:\s*(\d{4}-\d{2}-\d{2}))?(?:\s*\|\s*time:\s*(\d{2}:\d{2}))?\]/gi

  while ((match = calendarRegex.exec(content)) !== null) {
    actions.push({
      type: 'calendar',
      data: {
        title: match[1].trim(),
        date: match[2] || undefined,
        time: match[3] || undefined,
      },
    })
  }

  // Parse DRAFT actions: [DRAFT: subject | content]
  const draftRegex = /\[DRAFT:\s*([^\]|]+)\s*\|\s*([^\]]+)\]/gi

  while ((match = draftRegex.exec(content)) !== null) {
    actions.push({
      type: 'draft',
      data: {
        subject: match[1].trim(),
        content: match[2].trim(),
      },
    })
  }

  return actions
}

export function stripActionsFromContent(content: string): string {
  // Remove all action tags from the content
  return content
    .replace(/\[TASK:[^\]]+\]/gi, '')
    .replace(/\[CALENDAR:[^\]]+\]/gi, '')
    .replace(/\[DRAFT:[^\]]+\]/gi, '')
    .trim()
}
