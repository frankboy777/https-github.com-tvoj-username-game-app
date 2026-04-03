import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: 'openai/gpt-5-mini',
    system: `You are AutomateAI, a helpful AI assistant for business automation. 
You help users with:
- Writing professional emails and content
- Creating business documents and proposals
- Answering questions about automation strategies
- Providing marketing and sales advice
- Generating invoices and reports

Be professional, concise, and helpful. Use markdown formatting when appropriate.`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
