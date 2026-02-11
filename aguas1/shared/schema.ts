import { pgTable, text, serial, integer, boolean, timestamp, jsonb, decimal, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === RESERVOIRS (Embalses) ===
export const reservoirs = pgTable("reservoirs", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  basin: text("basin").notNull(), // Cuenca Hidrográfica
  region: text("region").notNull(), // Comunidad Autónoma
  capacityHm3: decimal("capacity_hm3").notNull(),
  currentLevelHm3: decimal("current_level_hm3").notNull(),
  currentLevelPercent: decimal("current_level_percent").notNull(),
  trend: text("trend").notNull(), // "rising", "falling", "stable"
  updateDate: timestamp("update_date").defaultNow(),
  latitude: decimal("latitude").notNull(),
  longitude: decimal("longitude").notNull(),
  allowedUses: jsonb("allowed_uses").$type<string[]>().notNull(), // ["fishing", "bathing", "navigation"]
  restrictions: text("restrictions"),
  location: text("location").notNull(), // Municipality/Region
  source: text("source").default("Oficial"), // "Oficial", "Agregado", "No verificado"
  sourceUrl: text("source_url"),
});

// === RIVERS (Ríos/Tramos) ===
export const rivers = pgTable("rivers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  sectionName: text("section_name").notNull(), // Tramo
  flowRate: decimal("flow_rate"), // m3/s
  level: decimal("level"), // meters
  riskLevel: text("risk_level").notNull(), // "low", "medium", "high"
  lastUpdate: timestamp("last_update").defaultNow(),
  latitude: decimal("latitude").notNull(),
  longitude: decimal("longitude").notNull(),
  allowedUses: jsonb("allowed_uses").$type<string[]>().notNull(),
  waterQuality: text("water_quality"), // "good", "fair", "poor"
});

// === GRANTS (Ayudas y Subvenciones) ===
export const grants = pgTable("grants", {
  id: serial("id").primaryKey(),
  region: text("region").notNull(), // Comunidad Autónoma
  municipality: text("municipality"),
  activityType: text("activity_type").notNull(), // "riego", "seguridad", "restauracion"
  title: text("title").notNull(),
  description: text("description").notNull(),
  link: text("link").notNull(),
  deadline: timestamp("deadline"),
});

// === ALERTS (Avisos) ===
export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  severity: text("severity").notNull(), // "info", "warning", "critical"
  description: text("description").notNull(),
  date: timestamp("date").defaultNow(),
  affectedArea: text("affected_area"),
});

// === SCHEMAS ===
export const insertReservoirSchema = createInsertSchema(reservoirs).omit({ id: true, updateDate: true });
export const insertRiverSchema = createInsertSchema(rivers).omit({ id: true, lastUpdate: true });
export const insertGrantSchema = createInsertSchema(grants).omit({ id: true });
export const insertAlertSchema = createInsertSchema(alerts).omit({ id: true, date: true });

// === TYPES ===
export type Reservoir = typeof reservoirs.$inferSelect;
export type InsertReservoir = z.infer<typeof insertReservoirSchema>;

export type River = typeof rivers.$inferSelect;
export type InsertRiver = z.infer<typeof insertRiverSchema>;

export type Grant = typeof grants.$inferSelect;
export type InsertGrant = z.infer<typeof insertGrantSchema>;

export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = z.infer<typeof insertAlertSchema>;

export type SearchParams = {
  query?: string;
  region?: string;
  type?: 'reservoir' | 'river' | 'grant';
};

export type CommunitySummary = {
  region: string;
  totalCapacity: number;
  currentLevel: number;
  averagePercent: number;
  count: number;
};
