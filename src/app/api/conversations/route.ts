import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/db/prisma'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const personaId = searchParams.get('personaId')

    const conversations = await prisma.conversation.findMany({
      where: {
        userId,
        isArchived: false,
        ...(personaId && { personaId }),
      },
      include: {
        persona: true,
        _count: {
          select: { messages: true },
        },
      },
      orderBy: [{ isPinned: 'desc' }, { lastMessageAt: 'desc' }],
    })

    return NextResponse.json(conversations)
  } catch (error) {
    console.error('Error fetching conversations:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { personaId, title } = await req.json()

    if (!personaId) {
      return new Response('Persona ID is required', { status: 400 })
    }

    const conversation = await prisma.conversation.create({
      data: {
        userId,
        personaId,
        title: title || 'New Conversation',
      },
      include: {
        persona: true,
      },
    })

    return NextResponse.json(conversation)
  } catch (error) {
    console.error('Error creating conversation:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}
