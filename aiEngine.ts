/**
 * Legacy AI helper disabled.
 *
 * This module previously sent VITE_OPENAI_API_KEY from the browser directly
 * to the provider. VITE_* values are bundled into client-side assets and are
 * not secrets. Active routes should use the server-side Supabase Edge
 * Functions exposed by aiClient.ts instead.
 */

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AIEngineConfig {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  timeout?: number;
  maxRetries?: number;
}

export interface AIResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export async function chatCompletion(
  _messages: ChatMessage[],
  _config: Partial<AIEngineConfig> = {}
): Promise<AIResponse> {
  throw new Error(
    'Direct browser-to-provider AI requests are disabled. Use the server-side Supabase Edge Functions in aiClient.ts.'
  );
}

async function disabled<T>(): Promise<T> {
  return chatCompletion([]) as Promise<T>;
}

export async function explainChapter(_params: {
  classLevel: string;
  subject: string;
  chapter: string;
  extractedText?: string;
  mode?: 'beginner' | 'exam_focused' | 'advanced' | 'rapid_revision';
}): Promise<string> {
  return disabled<string>();
}

export async function generateQuiz(_params: {
  topic: string;
  difficulty: number;
  questionCount: number;
  classLevel?: string;
}): Promise<Array<{
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}>> {
  return disabled<Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }>>();
}

export async function doubtChat(_params: {
  message: string;
  conversationHistory?: ChatMessage[];
}): Promise<string> {
  return disabled<string>();
}

export async function generateStudyPlan(_params: Record<string, unknown>): Promise<string> {
  return disabled<string>();
}

export async function regenerateExplanation(_params: {
  originalExplanation: string;
  topic: string;
  angle: 'simpler' | 'detailed' | 'examples' | 'visual';
}): Promise<string> {
  return disabled<string>();
}

export async function analyzeQuizMistakes(_params: {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
}): Promise<string> {
  return disabled<string>();
}

export async function detectWeaknessType(_params: Record<string, unknown>): Promise<string> {
  return disabled<string>();
}

export async function generateRevisionSummary(_params: Record<string, unknown>): Promise<string> {
  return disabled<string>();
}

export async function generateCinematicExplanation(_params: Record<string, unknown>): Promise<string> {
  return disabled<string>();
}

export async function generateTextToVideoScript(_params: Record<string, unknown>): Promise<string> {
  return disabled<string>();
}

export async function generateDailySchedule(_params: Record<string, unknown>): Promise<string> {
  return disabled<string>();
}
