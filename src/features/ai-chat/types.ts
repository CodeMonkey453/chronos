export type AiChatMode = 'explain' | 'eyewitness';

export interface AiChatHistoricalFigure {
  name: string;
  role: string;
  eraLabel: string;
}

export interface AiChatContext {
  lessonTitle: string;
  periodLabel: string;
  isGeneralOverview?: boolean;
  historicalFigure?: AiChatHistoricalFigure;
  cardTitle?: string;
  cardBody?: string;
  questionPrompt?: string;
  explanation?: string;
  uncertaintySummary?: string;
  sourcesSummary?: string;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface AiModelOption {
  id: string;
  displayName: string;
  isFree?: boolean;
}

export type AiErrorCode =
  | 'missing_key'
  | 'provider_mismatch'
  | 'offline'
  | 'bad_request'
  | 'unauthorized'
  | 'payment_required'
  | 'rate_limit'
  | 'service_unavailable'
  | 'invalid_response'
  | 'network_error';
