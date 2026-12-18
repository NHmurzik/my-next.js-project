import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  date
} from "drizzle-orm/pg-core";

export const todos = pgTable("todos", {
  id: serial("id").primaryKey(),

  title: text("title").notNull(),

  completed: boolean("completed")
    .default(false)
    .notNull(),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  dueDate: text("due_date").notNull().default(""),   
}); 