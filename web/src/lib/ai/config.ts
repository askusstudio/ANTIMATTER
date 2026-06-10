/**
 * ANTIMATTER AI Configuration
 * 
 * This file serves as the central configuration for AI features within the platform.
 * 
 * Supported Features Architecture:
 * - AI Proposal Generator: Background job using BullMQ, triggering LLM text generation and PDF assembly.
 * - AI Invoice Generator: Tool-calling via LLM to extract entity data from chat and populate PostgreSQL DB.
 * - AI Meeting Summary Generator: Audio transcription -> Vector Embedding (pgvector) -> RAG summary generation.
 * - AI Sales & HR Assistant: Real-time chat powered by Vercel AI SDK (see app/api/chat/route.ts).
 * 
 * Future integrations should register their prompt templates and tool definitions here.
 */

export const AI_CONFIG = {
  provider: 'openai',
  defaultModel: 'gpt-4o',
  maxTokens: 4096,
  embeddingModel: 'text-embedding-3-small',
  vectorDB: 'pgvector', // PostgreSQL extension
};

// Example Tool definition scaffold for future use
export const aiTools = {
  // generateInvoice: {
  //   description: 'Generate a draft invoice for a client',
  //   parameters: z.object({ clientId: z.string(), amount: z.number() }),
  //   execute: async (args) => { ... }
  // }
};
