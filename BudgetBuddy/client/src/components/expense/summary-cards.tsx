import React from 'react';
import { useExpense } from '@/contexts/expense-context';

const SummaryCards: React.FC = () => {
  const { getTotalExpenses, getMonthlyExpenses, formatCurrency } = useExpense();

  const totalExpenses = getTotalExpenses();
  const monthlyExpenses = getMonthlyExpenses();

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-4 text-white" data-testid="total-expenses-card">
        <div className="text-sm opacity-90">Total Spent</div>
        <div className="text-2xl font-bold" data-testid="total-expenses-amount">
          {formatCurrency(totalExpenses)}
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-success-500 to-success-600 rounded-xl p-4 text-white" data-testid="monthly-expenses-card">
        <div className="text-sm opacity-90">This Month</div>
        <div className="text-2xl font-bold" data-testid="monthly-expenses-amount">
          {formatCurrency(monthlyExpenses)}
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
