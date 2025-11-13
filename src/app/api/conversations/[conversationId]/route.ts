import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/db/prisma'
import { NextResponse } from 'next/server'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { conversationId } = await params

    const conversation = await prisma.conversation.findUnique({
      where: {
        id: conversationId,
        userId,
      },
      include: {
        persona: true,
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    })

    if (!conversation) {
      return new Response('Conversation not found', { status: 404 })
    }

    return NextResponse.json(conversation)
  } catch (error) {
    console.error('Error fetching conversation:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { conversationId } = await params
    const data = await req.json()

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId, userId },
    })

    if (!conversation) {
      return new Response('Conversation not found', { status: 404 })
    }

    const updated = await prisma.conversation.update({
      where: { id: conversationId },
      data,
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating conversation:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { conversationId } = await params

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId, userId },
    })

    if (!conversation) {
      return new Response('Conversation not found', { status: 404 })
    }

    await prisma.conversation.delete({
      where: { id: conversationId },
    })

    return new Response(null, { status: 204 })
  } catch (error) {
    console.error('Error deleting conversation:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}
