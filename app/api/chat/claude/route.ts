import { anthropic } from "@ai-sdk/anthropic"
import { streamText } from "ai"

export const maxDuration = 60

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = streamText({
    model: anthropic("claude-sonnet-4-20250514"),
    system: `You are Claude, an AI assistant created by Anthropic. You are helpful, harmless, and honest. 
You excel at coding, analysis, writing, and creative tasks.
When providing code, use clean formatting with proper syntax highlighting markers.
Be concise but thorough in your explanations.`,
    messages,
  })

  return result.toDataStreamResponse()
}
