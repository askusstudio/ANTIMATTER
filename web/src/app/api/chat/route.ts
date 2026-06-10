import { openai } from '@ai-sdk/openai';
import { streamText, convertToCoreMessages } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = await streamText({
      model: openai('gpt-4o'),
      messages: convertToCoreMessages(messages),
      system: `You are ANTIMATTER AI, a highly intelligent and capable Business Operating System assistant.
      You help founders, managers, and employees with HR, CRM, Project Management, and Financial tasks.
      You have access to real-time company data and can generate proposals, invoices, and reports when requested.
      Always respond in a professional, concise, and helpful manner.`,
      // Future: add tool calling here (e.g. tools: { generateInvoice: ... })
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("AI Route Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
