import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, cuppingSessions, descriptiveAssessments, affectiveAssessments, InsertCuppingSession, InsertDescriptiveAssessment, InsertAffectiveAssessment } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Cupping Session queries
export async function createCuppingSession(data: InsertCuppingSession) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(cuppingSessions).values(data);
}

export async function getCuppingSessionsByUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.select().from(cuppingSessions).where(eq(cuppingSessions.userId, userId));
}

export async function getCuppingSessionById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(cuppingSessions).where(eq(cuppingSessions.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateCuppingSession(id: number, data: Partial<InsertCuppingSession>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(cuppingSessions).set(data).where(eq(cuppingSessions.id, id));
}

export async function deleteCuppingSession(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.delete(cuppingSessions).where(eq(cuppingSessions.id, id));
}

// Descriptive Assessment queries
export async function createDescriptiveAssessment(data: InsertDescriptiveAssessment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(descriptiveAssessments).values(data);
}

export async function getDescriptiveAssessmentsBySession(sessionId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.select().from(descriptiveAssessments).where(eq(descriptiveAssessments.sessionId, sessionId));
}

export async function updateDescriptiveAssessment(id: number, data: Partial<InsertDescriptiveAssessment>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(descriptiveAssessments).set(data).where(eq(descriptiveAssessments.id, id));
}

// Affective Assessment queries
export async function createAffectiveAssessment(data: InsertAffectiveAssessment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(affectiveAssessments).values(data);
}

export async function getAffectiveAssessmentsBySession(sessionId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.select().from(affectiveAssessments).where(eq(affectiveAssessments.sessionId, sessionId));
}

export async function updateAffectiveAssessment(id: number, data: Partial<InsertAffectiveAssessment>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(affectiveAssessments).set(data).where(eq(affectiveAssessments.id, id));
}
