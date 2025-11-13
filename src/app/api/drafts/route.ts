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
    const conversationId = searchParams.get('conversationId')
    const type = searchParams.get('type')

    const drafts = await prisma.draft.findMany({
      where: {
        userId,
        ...(conversationId && { conversationId }),
        ...(type && { type }),
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(drafts)
  } catch (error) {
    console.error('Error fetching drafts:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const data = await req.json()
    const { conversationId, type, subject, content, metadata } = data

    if (!conversationId || !content) {
      return new Response('Conversation ID and content are required', {
        status: 400,
      })
    }

    const draft = await prisma.draft.create({
      data: {
        userId,
        conversationId,
        type: type || 'other',
        subject,
        content,
        metadata,
      },
    })

    return NextResponse.json(draft)
  } catch (error) {
    console.error('Error creating draft:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export async function DELETE(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const draftId = searchParams.get('id')

    if (!draftId) {
      return new Response('Draft ID is required', { status: 400 })
    }

    const draft = await prisma.draft.findUnique({
      where: { id: draftId, userId },
    })

    if (!draft) {
      return new Response('Draft not found', { status: 404 })
    }

    await prisma.draft.delete({
      where: { id: draftId },
    })

    return new Response(null, { status: 204 })
  } catch (error) {
    console.error('Error deleting draft:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}
