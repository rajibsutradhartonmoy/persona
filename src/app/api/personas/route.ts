import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/db/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const { userId } = await auth()
    if (!userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    // Get default personas and user's custom personas
    const personas = await prisma.persona.findMany({
      where: {
        OR: [{ isDefault: true }, { createdBy: userId }],
      },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
    })

    return NextResponse.json(personas)
  } catch (error) {
    console.error('Error fetching personas:', error)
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
    const { name, role, personality, systemPrompt, capabilities, avatarUrl, customization } = data

    if (!name || !role || !personality || !systemPrompt) {
      return new Response('Missing required fields', { status: 400 })
    }

    const persona = await prisma.persona.create({
      data: {
        name,
        role,
        personality,
        systemPrompt,
        capabilities: capabilities || [],
        avatarUrl,
        customization,
        isDefault: false,
        createdBy: userId,
      },
    })

    return NextResponse.json(persona)
  } catch (error) {
    console.error('Error creating persona:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}
