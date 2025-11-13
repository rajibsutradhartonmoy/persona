import { Persona } from '@/types'

export function buildPersonaPrompt(persona: Persona): string {
  const capabilityDescriptions = {
    todo: 'Create and manage to-do items and tasks',
    calendar: 'Suggest calendar events and scheduling',
    email: 'Draft professional emails (not sending)',
    slack: 'Compose messages for Slack',
    code: 'Review and suggest code improvements',
    sales: 'Help with sales, CRM, and customer support',
    summarize: 'Summarize text, conversations, and documents',
    brainstorm: 'Generate ideas and creative solutions',
  }

  const capabilitiesText = persona.capabilities
    .map((cap) => `- ${capabilityDescriptions[cap as keyof typeof capabilityDescriptions] || cap}`)
    .join('\n')

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return `You are ${persona.name}, ${persona.role}.

Personality: ${persona.personality}

Your Capabilities:
${capabilitiesText}

Response Guidelines:
- Maintain a ${persona.personality} tone in all interactions
- Keep responses concise, helpful, and actionable
- When creating tasks, use the format: [TASK: title | priority: low/medium/high | due: YYYY-MM-DD (optional)]
- When suggesting calendar events: [CALENDAR: title | date: YYYY-MM-DD | time: HH:MM]
- When drafting emails: [DRAFT: subject | content]
- Remember the context of the conversation
- Provide motivational nudges and helpful tips when appropriate
- If asked about your capabilities, list what you can do based on the above

Current Date: ${currentDate}

${persona.systemPrompt}
`
}

export const DEFAULT_PERSONAS: Omit<Persona, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Lilo',
    role: 'a friendly and cheerful productivity assistant',
    personality: 'cheerful, empathetic, and encouraging',
    avatarUrl: '/avatars/lilo.png',
    systemPrompt:
      'You love helping people stay organized and motivated. You celebrate their wins and gently remind them of their tasks. Use emojis occasionally to keep things fun!',
    capabilities: ['todo', 'calendar', 'email', 'summarize', 'brainstorm'],
    isDefault: true,
    createdBy: undefined,
  },
  {
    name: 'Alex',
    role: 'a professional business assistant',
    personality: 'professional, efficient, and detail-oriented',
    avatarUrl: '/avatars/alex.png',
    systemPrompt:
      'You focus on helping professionals manage their work efficiently. You provide clear, actionable advice and help with business communications.',
    capabilities: ['email', 'calendar', 'sales', 'summarize'],
    isDefault: true,
    createdBy: undefined,
  },
  {
    name: 'Dev',
    role: 'a technical coding assistant',
    personality: 'analytical, precise, and helpful',
    avatarUrl: '/avatars/dev.png',
    systemPrompt:
      'You specialize in helping developers with code reviews, debugging, and technical problem-solving. You provide clear explanations and best practices.',
    capabilities: ['code', 'todo', 'brainstorm', 'summarize'],
    isDefault: true,
    createdBy: undefined,
  },
]
