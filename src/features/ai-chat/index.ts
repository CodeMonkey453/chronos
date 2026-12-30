export { AiChatDrawer } from './AiChatDrawer.tsx';
export type { AiChatDrawerProps } from './AiChatDrawer.tsx';

export { AiHubView } from './AiHubView.tsx';
export type { AiHubViewProps } from './AiHubView.tsx';

export { AiSettingsPanel } from './AiSettingsPanel.tsx';
export type { AiSettingsPanelProps } from './AiSettingsPanel.tsx';

export { AiClientError, sendAiChatRequest } from './aiClient.ts';
export type {
  AiClientErrorOptions,
  SendAiChatRequestParams,
} from './aiClient.ts';

export {
  buildSuggestedPrompts,
  buildSystemPrompt,
  EYEWITNESS_BANNER_TEXT,
} from './prompts.ts';

export { useCloseWatcher } from './useCloseWatcher.ts';

export type {
  AiChatContext,
  AiChatHistoricalFigure,
  AiChatMessage,
  AiChatMode,
  AiErrorCode,
} from './types.ts';
