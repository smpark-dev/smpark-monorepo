import { useSyncExternalStore } from 'react';

import type { Chat } from '../core';

export const useChatState = (chat: Chat) =>
  useSyncExternalStore(chat.subscribe, chat.getState, chat.getState);
