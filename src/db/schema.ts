import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// Placeholder table so migrations have something to generate against.
// Replace once the real domain model exists.
export const examples = pgTable("examples", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
