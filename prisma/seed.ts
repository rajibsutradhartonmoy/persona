import { PrismaClient } from '@prisma/client'
import { DEFAULT_PERSONAS } from '../src/lib/ai/prompts'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Clear existing default personas
  await prisma.persona.deleteMany({
    where: { isDefault: true },
  })

  // Create default personas
  for (const personaData of DEFAULT_PERSONAS) {
    const persona = await prisma.persona.create({
      data: personaData,
    })
    console.log(`Created persona: ${persona.name}`)
  }

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
