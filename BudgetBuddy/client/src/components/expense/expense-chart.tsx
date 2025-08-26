import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useExpense } from '@/contexts/expense-context';
import { categories } from '@shared/schema';

const ExpenseChart: React.FC = () => {
  const { getCategoryBreakdown, formatCurrency } = useExpense();
  const categoryBreakdown = getCategoryBreakdown();

  const chartData = Object.entries(categoryBreakdown)
    .map(([category, amount]) => {
      const categoryInfo = categories.find(c => c.value === category);
      return {
        name: categoryInfo?.label.split(' ').slice(1).join(' ') || category,
        value: amount,
        category: category,
      };
    })
    .filter(item => item.value > 0)
    .sort((a, b) => b.value - a.value);

  const COLORS = {
    food: '#EF4444',
    transport: '#3B82F6',
    groceries: '#10B981',
    entertainment: '#8B5CF6',
    shopping: '#EC4899',
    health: '#059669',
    utilities: '#F59E0B',
    other: '#6B7280',
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-gray-200 dark:border-slate-700 shadow-lg">
          <p className="text-gray-900 dark:text-white font-medium">{payload[0].name}</p>
          <p className="text-primary-500 font-bold">{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700" data-testid="expense-chart">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending by Category</h3>
        <div className="h-48 flex items-center justify-center text-gray-500 dark:text-gray-400">
          <div className="text-center">
            <i className="fas fa-chart-pie text-4xl mb-2 opacity-50"></i>
            <p>No expenses to display</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700" data-testid="expense-chart">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending by Category</h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[entry.category as keyof typeof COLORS] || COLORS.other} 
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ 
                fontSize: '12px',
                color: 'var(--foreground)',
              }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseChart;
