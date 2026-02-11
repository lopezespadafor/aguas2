import { z } from 'zod';
import { insertReservoirSchema, insertRiverSchema, insertGrantSchema, insertAlertSchema, reservoirs, rivers, grants, alerts, type CommunitySummary } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  reservoirs: {
    list: {
      method: 'GET' as const,
      path: '/api/reservoirs' as const,
      input: z.object({
        basin: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof reservoirs.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/reservoirs/:id' as const,
      responses: {
        200: z.custom<typeof reservoirs.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    summary: {
      method: 'GET' as const,
      path: '/api/reservoirs/summary' as const,
      responses: {
        200: z.array(z.custom<CommunitySummary>()),
      },
    },
  },
  rivers: {
    list: {
      method: 'GET' as const,
      path: '/api/rivers' as const,
      responses: {
        200: z.array(z.custom<typeof rivers.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/rivers/:id' as const,
      responses: {
        200: z.custom<typeof rivers.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  grants: {
    list: {
      method: 'GET' as const,
      path: '/api/grants' as const,
      input: z.object({
        region: z.string().optional(),
        activityType: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof grants.$inferSelect>()),
      },
    },
  },
  alerts: {
    list: {
      method: 'GET' as const,
      path: '/api/alerts' as const,
      responses: {
        200: z.array(z.custom<typeof alerts.$inferSelect>()),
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

export type ReservoirResponse = typeof reservoirs.$inferSelect;
export type RiverResponse = typeof rivers.$inferSelect;
export type GrantResponse = typeof grants.$inferSelect;
export type AlertResponse = typeof alerts.$inferSelect;
