'use client';

export type SSEMessage =
  | { type: 'connected' }
  | { type: 'like_updated'; buildId: string; likesCount: number };

type SSEListener = (data: SSEMessage) => void;

let eventSource: EventSource | null = null;
const listeners = new Set<SSEListener>();

export function subscribeToSSE(callback: SSEListener) {
  if (!eventSource) {
    eventSource = new EventSource('/api/builds/updates');

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data) as SSEMessage;
      listeners.forEach((listener) => listener(data));
    };

    eventSource.onerror = (err) => {
      console.warn('⚠️ [SSE-CLIENT] Ошибка соединения', err);
      eventSource?.close();
      eventSource = null;
    };
  }

  listeners.add(callback);

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && eventSource) {
      eventSource.close();
      eventSource = null;
    }
  };
}
