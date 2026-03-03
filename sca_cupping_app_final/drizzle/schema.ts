import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Cupping Session - Stores metadata for each cupping session
 */
export const cuppingSessions = mysqlTable("cupping_sessions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  evaluatorName: varchar("evaluatorName", { length: 255 }).notNull(),
  date: varchar("date", { length: 10 }).notNull(), // YYYY-MM-DD format
  purpose: text("purpose"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CuppingSession = typeof cuppingSessions.$inferSelect;
export type InsertCuppingSession = typeof cuppingSessions.$inferInsert;

/**
 * Descriptive Assessment - Stores descriptive evaluation data
 */
export const descriptiveAssessments = mysqlTable("descriptive_assessments", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  sampleNumber: varchar("sampleNumber", { length: 50 }).notNull(),
  
  // Fragrance & Aroma Intensity (0-10 scale)
  fragranceIntensity: int("fragranceIntensity"),
  aromaIntensity: int("aromaIntensity"),
  
  // Flavor & Aftertaste Intensity (0-10 scale)
  flavorIntensity: int("flavorIntensity"),
  aftertasteIntensity: int("aftertasteIntensity"),
  
  // Acidity & Sweetness & Mouthfeel Intensity (0-10 scale)
  acidityIntensity: int("acidityIntensity"),
  sweetnessIntensity: int("sweetnessIntensity"),
  mouthfeelIntensity: int("mouthfeelIntensity"),
  
  // Flavor descriptors (comma-separated for simplicity)
  flavorDescriptors: text("flavorDescriptors"), // e.g., "fruity,citrus,nutty"
  
  // Aftertaste descriptors
  aftertasteDescriptors: text("aftertasteDescriptors"),
  mainTastes: varchar("mainTastes", { length: 255 }), // e.g., "salty,bitter"
  
  // Acidity type
  acidityType: varchar("acidityType", { length: 100 }), // "dry", "sweet", or both
  
  // Mouthfeel descriptors
  mouthfeelDescriptors: text("mouthfeelDescriptors"), // e.g., "rough,oily,mouth-drying"
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DescriptiveAssessment = typeof descriptiveAssessments.$inferSelect;
export type InsertDescriptiveAssessment = typeof descriptiveAssessments.$inferInsert;

/**
 * Affective Assessment - Stores affective evaluation data and scores
 */
export const affectiveAssessments = mysqlTable("affective_assessments", {
  id: int("id").autoincrement().primaryKey(),
  sessionId: int("sessionId").notNull(),
  sampleNumber: varchar("sampleNumber", { length: 50 }).notNull(),
  
  // Impression of Quality Scores (1-9 scale)
  fragranceScore: int("fragranceScore"),
  aromaScore: int("aromaScore"),
  flavorScore: int("flavorScore"),
  aftertasteScore: int("aftertasteScore"),
  acidityScore: int("acidityScore"),
  sweetnessScore: int("sweetnessScore"),
  mouthfeelScore: int("mouthfeelScore"),
  overallScore: int("overallScore"),
  
  // Defect tracking
  nonUniformCups: int("nonUniformCups").default(0),
  defectiveCups: int("defectiveCups").default(0),
  defectTypes: varchar("defectTypes", { length: 255 }), // "moldy", "phenolic", "potato", etc.
  
  // Calculated final score
  finalScore: varchar("finalScore", { length: 10 }), // Stored as string to preserve decimal
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AffectiveAssessment = typeof affectiveAssessments.$inferSelect;
export type InsertAffectiveAssessment = typeof affectiveAssessments.$inferInsert;