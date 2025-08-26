import React from 'react';
import { useTheme } from '@/contexts/theme-context';
import { useExpense } from '@/contexts/expense-context';
import SummaryCards from '@/components/expense/summary-cards';
import ExpenseChart from '@/components/expense/expense-chart';
import ExpenseItem from '@/components/expense/expense-item';

const HomePage: React.FC = () => {
  const { toggleTheme } = useTheme();
  const { state } = useExpense();

  return (
    <div>
      {/* App Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white" data-testid="app-title">
            ExpenseTracker
          </h1>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
            data-testid="button-theme-toggle"
          >
            <i className="fas fa-moon dark:hidden"></i>
            <i className="fas fa-sun hidden dark:inline"></i>
          </button>
        </div>
      </header>

      <div className="p-6 space-y-4">
        {/* Summary Cards */}
        <SummaryCards />

        {/* Chart Section */}
        <ExpenseChart />
      </div>

      {/* Recent Expenses List */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Expenses</h3>
        </div>
        
        {state.isLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700 animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                  </div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : state.expenses.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-receipt text-4xl text-gray-300 dark:text-gray-600 mb-4"></i>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No expenses yet</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">Start tracking your expenses by adding your first one!</p>
          </div>
        ) : (
          <div className="space-y-3" data-testid="expenses-list">
            {state.expenses.slice(0, 10).map((expense) => (
              <ExpenseItem 
                key={expense.id} 
                expense={expense}
              />
            ))}
          </div>
        )}

        {state.error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-lg p-4 mt-4">
            <div className="flex items-center">
              <i className="fas fa-exclamation-triangle text-red-600 dark:text-red-400 mr-2"></i>
              <span className="text-red-700 dark:text-red-300">{state.error}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
