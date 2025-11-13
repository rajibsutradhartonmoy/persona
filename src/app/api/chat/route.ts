import { streamText } from 'ai'
import { google } from '@ai-sdk/google'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/db/prisma'
import { buildPersonaPrompt } from '@/lib/ai/prompts'
import { parseAIActions } from '@/lib/ai/actions'

export const runtime = 'edge'

export async function POST(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { messages, personaId, conversationId } = await req.json()

    if (!personaId) {
      return new Response('Persona ID is required', { status: 400 })
    }

    // Load persona
    const persona = await prisma.persona.findUnique({
      where: { id: personaId },
    })

    if (!persona) {
      return new Response('Persona not found', { status: 404 })
    }

    // Build system prompt
    const systemPrompt = buildPersonaPrompt(persona)

    // Stream AI response
    const result = await streamText({
      model: google('gemini-1.5-flash'),
      system: systemPrompt,
      messages,
      temperature: 0.7,
      maxTokens: 2000,
      async onFinish({ text }) {
        // Save the conversation and messages
        try {
          let conversation = conversationId
            ? await prisma.conversation.findUnique({
                where: { id: conversationId, userId },
              })
            : null

          // Create conversation if it doesn't exist
          if (!conversation) {
            const title =
              messages[0]?.content?.substring(0, 50) || 'New Conversation'
            conversation = await prisma.conversation.create({
              data: {
                userId,
                personaId,
                title,
                lastMessageAt: new Date(),
              },
            })
          }

          // Save user message
          await prisma.message.create({
            data: {
              conversationId: conversation.id,
              role: 'user',
              content: messages[messages.length - 1].content,
            },
          })

          // Save assistant message
          await prisma.message.create({
            data: {
              conversationId: conversation.id,
              role: 'assistant',
              content: text,
            },
          })

          // Update conversation lastMessageAt
          await prisma.conversation.update({
            where: { id: conversation.id },
            data: { lastMessageAt: new Date() },
          })

          // Parse and create actions (tasks, drafts, etc.)
          const actions = parseAIActions(text)
          for (const action of actions) {
            if (action.type === 'task') {
              await prisma.task.create({
                data: {
                  userId,
                  conversationId: conversation.id,
                  title: action.data.title || 'Untitled Task',
                  priority: action.data.priority || 'medium',
                  dueDate: action.data.date
                    ? new Date(action.data.date)
                    : undefined,
                },
              })
            } else if (action.type === 'draft') {
              await prisma.draft.create({
                data: {
                  userId,
                  conversationId: conversation.id,
                  type: 'email',
                  subject: action.data.subject,
                  content: action.data.content || '',
                },
              })
            }
          }
        } catch (error) {
          console.error('Error saving conversation:', error)
        }
      },
    })

    return result.toDataStreamResponse()
  } catch (error) {
    console.error('Error in chat API:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}
