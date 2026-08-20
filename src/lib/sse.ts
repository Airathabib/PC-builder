const globalForSSE = globalThis as unknown as {
  __sseClients?: Set<ReadableStreamDefaultController>;
};

if (!globalForSSE.__sseClients) {
  globalForSSE.__sseClients = new Set<ReadableStreamDefaultController>();
}

export const sseClients = globalForSSE.__sseClients;

export function broadcastUpdate(data: {
  type: string;
  buildId: string;
  likesCount: number;
}) {
  console.log(
    `📡 [SSE-BROADCAST] Отправляю ${sseClients.size} клиентам:`,
    data,
  );

  const message = `data: ${JSON.stringify(data)}\n\n`;
  const encoder = new TextEncoder();

  sseClients.forEach((client) => {
    try {
      client.enqueue(encoder.encode(message));
    } catch (error) {
      console.log('🧹 [SSE] Удаляем мертвого клиента из памяти');
      sseClients.delete(client);
    }
  });
}
