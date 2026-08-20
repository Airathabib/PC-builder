// app/api/builds/updates/route.ts
import { NextRequest } from 'next/server';
import { sseClients } from '@/lib/sse';

export async function GET(req: NextRequest) {
  const stream = new ReadableStream({
    start(controller) {
      sseClients.add(controller);
      console.log(`🟢 [SSE] Клиент подключен. Всего: ${sseClients.size}`);

      controller.enqueue(
        new TextEncoder().encode(
          `data: ${JSON.stringify({ type: 'connected' })}\n\n`,
        ),
      );

      req.signal.addEventListener('abort', () => {
        sseClients.delete(controller);
        controller.close();
        console.log(`🔴 [SSE] Клиент отключен. Осталось: ${sseClients.size}`);
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
