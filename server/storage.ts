import { 
  type User, 
  type InsertUser,
  type CaseStudy,
  type InsertCaseStudy,
  users,
  caseStudies,
} from "@shared/schema";
import { randomUUID } from "crypto";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";

// Initialize database connection only if DATABASE_URL is available
let db: ReturnType<typeof drizzle> | null = null;

if (process.env.DATABASE_URL) {
  const sql = neon(process.env.DATABASE_URL);
  db = drizzle(sql);
  console.log("Database connection initialized");
} else {
  console.warn("DATABASE_URL not set - database features will be unavailable");
}

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Case Studies
  getAllCaseStudies(): Promise<CaseStudy[]>;
  getCaseStudy(slug: string): Promise<CaseStudy | undefined>;
  createCaseStudy(caseStudy: InsertCaseStudy): Promise<CaseStudy>;
}

export class DbStorage implements IStorage {
  private ensureDb() {
    if (!db) {
      throw new Error("Database not available - DATABASE_URL not configured");
    }
    return db;
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    const database = this.ensureDb();
    const result = await database.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const database = this.ensureDb();
    const result = await database.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const database = this.ensureDb();
    const result = await database.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Case Studies
  async getAllCaseStudies(): Promise<CaseStudy[]> {
    const database = this.ensureDb();
    return await database.select().from(caseStudies);
  }

  async getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
    const database = this.ensureDb();
    const result = await database.select().from(caseStudies).where(eq(caseStudies.slug, slug));
    return result[0];
  }

  async createCaseStudy(caseStudy: InsertCaseStudy): Promise<CaseStudy> {
    const database = this.ensureDb();
    const result = await database.insert(caseStudies).values(caseStudy).returning();
    return result[0];
  }
}

export const storage = new DbStorage();
