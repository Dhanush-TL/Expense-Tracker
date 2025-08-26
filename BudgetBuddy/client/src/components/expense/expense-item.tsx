import React from 'react';
import { format } from 'date-fns';
import { Expense } from '@shared/schema';
import { categories } from '@shared/schema';
import { useExpense } from '@/contexts/expense-context';

interface ExpenseItemProps {
  expense: Expense;
  onEdit?: (expense: Expense) => void;
  onDelete?: (id: string) => void;
}

const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense, onEdit, onDelete }) => {
  const { formatCurrency } = useExpense();
  const categoryInfo = categories.find(c => c.value === expense.category);
  const formattedDate = format(new Date(expense.date), 'MMM dd, h:mm a');

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(c => c.value === category);
    return categoryData?.icon || 'fas fa-box';
  };

  const getCategoryColorClass = (category: string) => {
    return `expense-category-${category}`;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700" data-testid={`expense-item-${expense.id}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getCategoryColorClass(expense.category)}`}>
            <i className={`${getCategoryIcon(expense.category)} text-sm`} data-testid={`expense-icon-${expense.category}`}></i>
          </div>
          <div>
            <div className="font-medium text-gray-900 dark:text-white" data-testid={`expense-description-${expense.id}`}>
              {expense.description}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400" data-testid={`expense-date-${expense.id}`}>
              {formattedDate}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-bold text-gray-900 dark:text-white" data-testid={`expense-amount-${expense.id}`}>
            {formatCurrency(parseFloat(expense.amount))}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400" data-testid={`expense-category-${expense.id}`}>
            {categoryInfo?.label.split(' ').slice(1).join(' ') || expense.category}
          </div>
        </div>
      </div>
      
      {(onEdit || onDelete) && (
        <div className="flex justify-end space-x-2 mt-3 pt-3 border-t border-gray-200 dark:border-slate-700">
          {onEdit && (
            <button
              onClick={() => onEdit(expense)}
              className="text-primary-500 text-sm font-medium hover:text-primary-600"
              data-testid={`button-edit-${expense.id}`}
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(expense.id)}
              className="text-red-500 text-sm font-medium hover:text-red-600"
              data-testid={`button-delete-${expense.id}`}
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ExpenseItem;
