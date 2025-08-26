import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Expense, InsertExpense, currencies, type CurrencyCode } from '@shared/schema';
import { localStorageService } from '@/lib/local-storage';

interface ExpenseState {
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
  username: string;
  currency: CurrencyCode;
}

type ExpenseAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_EXPENSES'; payload: Expense[] }
  | { type: 'ADD_EXPENSE'; payload: Expense }
  | { type: 'UPDATE_EXPENSE'; payload: Expense }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'SET_USERNAME'; payload: string }
  | { type: 'SET_CURRENCY'; payload: CurrencyCode };

const initialState: ExpenseState = {
  expenses: [],
  isLoading: false,
  error: null,
  username: 'John Doe',
  currency: 'INR',
};

const expenseReducer = (state: ExpenseState, action: ExpenseAction): ExpenseState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_EXPENSES':
      return { ...state, expenses: action.payload };
    case 'ADD_EXPENSE':
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case 'UPDATE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map(expense =>
          expense.id === action.payload.id ? action.payload : expense
        ),
      };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload),
      };
    case 'SET_USERNAME':
      return { ...state, username: action.payload };
    case 'SET_CURRENCY':
      return { ...state, currency: action.payload };
    default:
      return state;
  }
};

interface ExpenseContextType {
  state: ExpenseState;
  addExpense: (expense: InsertExpense) => Promise<void>;
  updateExpense: (id: string, expense: Partial<InsertExpense>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  setUsername: (username: string) => void;
  setCurrency: (currency: CurrencyCode) => void;
  formatCurrency: (amount: number) => string;
  getTotalExpenses: () => number;
  getMonthlyExpenses: () => number;
  getCategoryBreakdown: () => Record<string, number>;
  getTopCategories: () => Array<{ name: string; amount: number; category: string }>;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const useExpense = (): ExpenseContextType => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};

interface ExpenseProviderProps {
  children: React.ReactNode;
}

export const ExpenseProvider: React.FC<ExpenseProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, {
    ...initialState,
    username: localStorageService.getItem<string>('username') || 'John Doe',
    currency: localStorageService.getItem<CurrencyCode>('currency') || 'INR',
  });

  // Sync with localStorage
  useEffect(() => {
    const savedExpenses = localStorageService.getItem<Expense[]>('expenses') || [];
    dispatch({ type: 'SET_EXPENSES', payload: savedExpenses });
  }, []);

  useEffect(() => {
    localStorageService.setItem('expenses', state.expenses);
  }, [state.expenses]);

  const addExpense = async (expense: InsertExpense): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      const newExpense: Expense = {
        ...expense,
        id: crypto.randomUUID(),
        createdAt: new Date(),
      };

      dispatch({ type: 'ADD_EXPENSE', payload: newExpense });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add expense' });
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const updateExpense = async (id: string, expense: Partial<InsertExpense>): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      const existingExpense = state.expenses.find(e => e.id === id);
      if (!existingExpense) {
        throw new Error('Expense not found');
      }

      const updatedExpense: Expense = {
        ...existingExpense,
        ...expense,
      };

      dispatch({ type: 'UPDATE_EXPENSE', payload: updatedExpense });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update expense' });
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const deleteExpense = async (id: string): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      dispatch({ type: 'DELETE_EXPENSE', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete expense' });
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const setUsername = (username: string): void => {
    dispatch({ type: 'SET_USERNAME', payload: username });
    localStorageService.setItem('username', username);
  };

  const setCurrency = (currency: CurrencyCode): void => {
    dispatch({ type: 'SET_CURRENCY', payload: currency });
    localStorageService.setItem('currency', currency);
  };

  const formatCurrency = (amount: number): string => {
    const currencyInfo = currencies.find(c => c.code === state.currency);
    const symbol = currencyInfo?.symbol || '₹';
    return `${symbol}${amount.toFixed(2)}`;
  };

  const getTotalExpenses = (): number => {
    return state.expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
  };

  const getMonthlyExpenses = (): number => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    return state.expenses
      .filter(expense => new Date(expense.date) >= startOfMonth)
      .reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
  };

  const getCategoryBreakdown = (): Record<string, number> => {
    return state.expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + parseFloat(expense.amount);
      return acc;
    }, {} as Record<string, number>);
  };

  const getTopCategories = () => {
    const breakdown = getCategoryBreakdown();
    return Object.entries(breakdown)
      .map(([category, amount]) => ({ name: category, amount, category }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  };

  const value: ExpenseContextType = {
    state,
    addExpense,
    updateExpense,
    deleteExpense,
    setUsername,
    setCurrency,
    formatCurrency,
    getTotalExpenses,
    getMonthlyExpenses,
    getCategoryBreakdown,
    getTopCategories,
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};
