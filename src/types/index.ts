// Persona types
export interface Persona {
  id: string
  name: string
  role: string
  personality: string
  avatarUrl?: string
  systemPrompt: string
  capabilities: string[]
  customization?: Record<string, any>
  isDefault: boolean
  createdBy?: string
  createdAt: Date
  updatedAt: Date
}

// Conversation types
export interface Conversation {
  id: string
  userId: string
  personaId: string
  persona?: Persona
  title: string
  lastMessageAt: Date
  isPinned: boolean
  isArchived: boolean
  createdAt: Date
  updatedAt: Date
}

// Message types
export interface Message {
  id: string
  conversationId: string
  role: 'user' | 'assistant'
  content: string
  metadata?: Record<string, any>
  createdAt: Date
}

// Task types
export interface Task {
  id: string
  userId: string
  conversationId?: string
  title: string
  description?: string
  status: 'pending' | 'completed'
  dueDate?: Date
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
  updatedAt: Date
}

// Draft types
export interface Draft {
  id: string
  userId: string
  conversationId: string
  type: 'email' | 'slack' | 'other'
  subject?: string
  content: string
  metadata?: Record<string, any>
  createdAt: Date
  updatedAt: Date
}

// AI Action types (parsed from AI responses)
export interface AIAction {
  type: 'task' | 'calendar' | 'draft'
  data: {
    title?: string
    content?: string
    subject?: string
    date?: string
    time?: string
    priority?: 'low' | 'medium' | 'high'
  }
}
