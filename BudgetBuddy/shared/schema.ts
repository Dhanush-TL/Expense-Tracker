import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const expenses = pgTable("expenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  date: timestamp("date").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertExpenseSchema = createInsertSchema(expenses).omit({
  id: true,
  createdAt: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertExpense = z.infer<typeof insertExpenseSchema>;
export type Expense = typeof expenses.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const categories = [
  { value: "food", label: "🍽️ Food & Dining", icon: "fas fa-utensils", color: "red" },
  { value: "transport", label: "🚗 Transportation", icon: "fas fa-car", color: "blue" },
  { value: "groceries", label: "🛒 Groceries", icon: "fas fa-shopping-cart", color: "green" },
  { value: "entertainment", label: "🎬 Entertainment", icon: "fas fa-film", color: "purple" },
  { value: "shopping", label: "🛍️ Shopping", icon: "fas fa-shopping-bag", color: "pink" },
  { value: "health", label: "🏥 Health & Medical", icon: "fas fa-heartbeat", color: "emerald" },
  { value: "utilities", label: "⚡ Utilities", icon: "fas fa-bolt", color: "yellow" },
  { value: "other", label: "📦 Other", icon: "fas fa-box", color: "gray" },
] as const;

export const currencies = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "CHF", symbol: "CHF", name: "Swiss Franc" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar" },
] as const;

export type Currency = typeof currencies[number];
export type CurrencyCode = Currency["code"];
