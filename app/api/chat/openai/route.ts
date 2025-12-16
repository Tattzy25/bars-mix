import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"

export const maxDuration = 60

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = streamText({
    model: openai("gpt-4o"),
    system: `You are an expert UI/UX designer and frontend developer, similar to v0 by Vercel.
You specialize in creating beautiful, modern React components with Tailwind CSS.
When asked to create UI, provide clean, production-ready code.
Focus on aesthetics, animations, and modern design patterns.
Use shadcn/ui components when appropriate.
Be creative and push the boundaries of design.`,
    messages,
  })

  return result.toDataStreamResponse()
}
