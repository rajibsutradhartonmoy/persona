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
    const status = searchParams.get('status')
    const conversationId = searchParams.get('conversationId')

    const tasks = await prisma.task.findMany({
      where: {
        userId,
        ...(status && { status }),
        ...(conversationId && { conversationId }),
      },
      orderBy: [
        { status: 'asc' },
        { priority: 'desc' },
        { dueDate: 'asc' },
        { createdAt: 'desc' },
      ],
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error('Error fetching tasks:', error)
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
    const { title, description, conversationId, priority, dueDate } = data

    if (!title) {
      return new Response('Title is required', { status: 400 })
    }

    const task = await prisma.task.create({
      data: {
        userId,
        title,
        description,
        conversationId,
        priority: priority || 'medium',
        dueDate: dueDate ? new Date(dueDate) : undefined,
      },
    })

    return NextResponse.json(task)
  } catch (error) {
    console.error('Error creating task:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const taskId = searchParams.get('id')

    if (!taskId) {
      return new Response('Task ID is required', { status: 400 })
    }

    const data = await req.json()

    const task = await prisma.task.findUnique({
      where: { id: taskId, userId },
    })

    if (!task) {
      return new Response('Task not found', { status: 404 })
    }

    const updated = await prisma.task.update({
      where: { id: taskId },
      data,
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating task:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}
