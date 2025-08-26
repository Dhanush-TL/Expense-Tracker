import { type Expense, type InsertExpense, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Expense operations
  getExpenses(): Promise<Expense[]>;
  getExpenseById(id: string): Promise<Expense | undefined>;
  createExpense(expense: InsertExpense): Promise<Expense>;
  updateExpense(id: string, expense: Partial<InsertExpense>): Promise<Expense | undefined>;
  deleteExpense(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private expenses: Map<string, Expense>;

  constructor() {
    this.users = new Map();
    this.expenses = new Map();
    
    // Initialize with seed data
    this.initializeSeedData();
  }

  private initializeSeedData() {
    const sampleExpenses: Expense[] = [
      {
        id: "1",
        amount: "24.50",
        category: "food",
        description: "Lunch at Cafe",
        date: new Date(),
        createdAt: new Date(),
      },
      {
        id: "2",
        amount: "65.00",
        category: "transport",
        description: "Gas Station",
        date: new Date(Date.now() - 86400000), // Yesterday
        createdAt: new Date(Date.now() - 86400000),
      },
      {
        id: "3",
        amount: "127.80",
        category: "groceries",
        description: "Weekly Groceries",
        date: new Date(Date.now() - 172800000), // 2 days ago
        createdAt: new Date(Date.now() - 172800000),
      },
      {
        id: "4",
        amount: "89.99",
        category: "entertainment",
        description: "Movie Night",
        date: new Date(Date.now() - 259200000), // 3 days ago
        createdAt: new Date(Date.now() - 259200000),
      },
      {
        id: "5",
        amount: "45.30",
        category: "utilities",
        description: "Internet Bill",
        date: new Date(Date.now() - 345600000), // 4 days ago
        createdAt: new Date(Date.now() - 345600000),
      }
    ];

    sampleExpenses.forEach(expense => {
      this.expenses.set(expense.id, expense);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getExpenses(): Promise<Expense[]> {
    return Array.from(this.expenses.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getExpenseById(id: string): Promise<Expense | undefined> {
    return this.expenses.get(id);
  }

  async createExpense(insertExpense: InsertExpense): Promise<Expense> {
    const id = randomUUID();
    const expense: Expense = {
      ...insertExpense,
      id,
      createdAt: new Date(),
    };
    this.expenses.set(id, expense);
    return expense;
  }

  async updateExpense(id: string, updateExpense: Partial<InsertExpense>): Promise<Expense | undefined> {
    const existing = this.expenses.get(id);
    if (!existing) return undefined;

    const updated: Expense = {
      ...existing,
      ...updateExpense,
    };
    this.expenses.set(id, updated);
    return updated;
  }

  async deleteExpense(id: string): Promise<boolean> {
    return this.expenses.delete(id);
  }
}

export const storage = new MemStorage();
