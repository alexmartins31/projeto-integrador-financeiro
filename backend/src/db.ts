import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";

export const sqlite = new Database("database.db"); // cria arquivo automaticamente
export const db = drizzle(sqlite);
