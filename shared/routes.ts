import { z } from 'zod';
import { insertCallbackSchema, callbacks } from './schema';

export const api = {
  callbacks: {
    list: {
      method: 'GET' as const,
      path: '/api/callbacks',
      responses: {
        200: z.array(z.custom<typeof callbacks.$inferSelect>()),
      },
    },
    status: {
      method: 'GET' as const,
      path: '/api/3ds/status/:md',
      responses: {
        200: z.any(),
      },
    },
    // The 3DS callback endpoint - external facing
    receive3ds: {
      method: 'POST' as const,
      path: '/3ds/callback', // Matching user's request
      input: z.any(), // Accept anything as it's a webhook
      responses: {
        200: z.string(), // Returns "OK"
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
