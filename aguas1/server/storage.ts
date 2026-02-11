import { db } from "./db";
import {
  reservoirs, rivers, grants, alerts,
  type Reservoir, type InsertReservoir,
  type River, type InsertRiver,
  type Grant, type InsertGrant,
  type Alert, type InsertAlert,
  type CommunitySummary
} from "@shared/schema";
import { eq, ilike, and, sql } from "drizzle-orm";

export interface IStorage {
  // Reservoirs
  getReservoirs(basin?: string): Promise<Reservoir[]>;
  getReservoir(id: number): Promise<Reservoir | undefined>;
  createReservoir(reservoir: InsertReservoir): Promise<Reservoir>;
  getCommunitySummaries(): Promise<CommunitySummary[]>;

  // Rivers
  getRivers(): Promise<River[]>;
  getRiver(id: number): Promise<River | undefined>;
  createRiver(river: InsertRiver): Promise<River>;

  // Grants
  getGrants(region?: string, activityType?: string): Promise<Grant[]>;
  createGrant(grant: InsertGrant): Promise<Grant>;

  // Alerts
  getAlerts(): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
}

export class DatabaseStorage implements IStorage {
  // Reservoirs
  async getReservoirs(basin?: string): Promise<Reservoir[]> {
    if (basin) {
      return await db.select().from(reservoirs).where(ilike(reservoirs.basin, `%${basin}%`));
    }
    return await db.select().from(reservoirs);
  }

  async getReservoir(id: number): Promise<Reservoir | undefined> {
    const [reservoir] = await db.select().from(reservoirs).where(eq(reservoirs.id, id));
    return reservoir;
  }

  async createReservoir(reservoir: InsertReservoir): Promise<Reservoir> {
    const [newReservoir] = await db.insert(reservoirs).values(reservoir).returning();
    return newReservoir;
  }

  async getCommunitySummaries(): Promise<CommunitySummary[]> {
    const results = await db.select({
      region: reservoirs.region,
      totalCapacity: sql<number>`sum(${reservoirs.capacityHm3})::float`,
      currentLevel: sql<number>`sum(${reservoirs.currentLevelHm3})::float`,
      averagePercent: sql<number>`avg(${reservoirs.currentLevelPercent})::float`,
      count: sql<number>`count(*)::int`,
    }).from(reservoirs).groupBy(reservoirs.region);
    return results;
  }

  // Rivers
  async getRivers(): Promise<River[]> {
    return await db.select().from(rivers);
  }

  async getRiver(id: number): Promise<River | undefined> {
    const [river] = await db.select().from(rivers).where(eq(rivers.id, id));
    return river;
  }

  async createRiver(river: InsertRiver): Promise<River> {
    const [newRiver] = await db.insert(rivers).values(river).returning();
    return newRiver;
  }

  // Grants
  async getGrants(region?: string, activityType?: string): Promise<Grant[]> {
    if (region && activityType) {
      return await db.select().from(grants).where(
        and(
          ilike(grants.region, `%${region}%`),
          ilike(grants.activityType, `%${activityType}%`)
        )
      );
    } else if (region) {
      return await db.select().from(grants).where(ilike(grants.region, `%${region}%`));
    } else if (activityType) {
      return await db.select().from(grants).where(ilike(grants.activityType, `%${activityType}%`));
    }
    return await db.select().from(grants);
  }

  async createGrant(grant: InsertGrant): Promise<Grant> {
    const [newGrant] = await db.insert(grants).values(grant).returning();
    return newGrant;
  }

  // Alerts
  async getAlerts(): Promise<Alert[]> {
    return await db.select().from(alerts);
  }

  async createAlert(alert: InsertAlert): Promise<Alert> {
    const [newAlert] = await db.insert(alerts).values(alert).returning();
    return newAlert;
  }
}

export const storage = new DatabaseStorage();
