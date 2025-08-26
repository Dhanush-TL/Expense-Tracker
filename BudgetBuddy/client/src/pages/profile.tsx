import React, { useState } from 'react';
import { useExpense } from '@/contexts/expense-context';
import { useTheme } from '@/contexts/theme-context';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories, currencies, type CurrencyCode } from '@shared/schema';

const ProfilePage: React.FC = () => {
  const { state, setUsername, setCurrency, formatCurrency, getTotalExpenses, getMonthlyExpenses, getTopCategories } = useExpense();
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const [editingUsername, setEditingUsername] = useState(false);
  const [tempUsername, setTempUsername] = useState(state.username);

  const totalExpenses = getTotalExpenses();
  const monthlyExpenses = getMonthlyExpenses();
  const topCategories = getTopCategories();

  const handleSaveUsername = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername.trim());
      setEditingUsername(false);
      toast({
        title: 'Success!',
        description: 'Username updated successfully',
      });
    }
  };

  const handleCancelEdit = () => {
    setTempUsername(state.username);
    setEditingUsername(false);
  };

  const handleExportData = () => {
    const data = {
      username: state.username,
      expenses: state.expenses,
      exportDate: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-tracker-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast({
      title: 'Success!',
      description: 'Data exported successfully',
    });
  };

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(c => c.value === category);
    return categoryData?.icon || 'fas fa-box';
  };

  const getCategoryColorClass = (category: string) => {
    return `expense-category-${category}`;
  };

  const getCategoryLabel = (category: string) => {
    const categoryData = categories.find(c => c.value === category);
    return categoryData?.label.split(' ').slice(1).join(' ') || category;
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white" data-testid="page-title">
            Profile
          </h1>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Profile Header */}
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-user text-white text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white" data-testid="username-display">
            {state.username}
          </h2>
          <p className="text-gray-500 dark:text-gray-400">Expense Tracker User</p>
        </div>

        {/* Edit Username */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Edit Profile</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Username
              </Label>
              {editingUsername ? (
                <div className="flex space-x-2">
                  <Input
                    id="username"
                    value={tempUsername}
                    onChange={(e) => setTempUsername(e.target.value)}
                    className="flex-1"
                    data-testid="input-username"
                  />
                  <Button onClick={handleSaveUsername} size="sm" data-testid="button-save-username">
                    Save
                  </Button>
                  <Button onClick={handleCancelEdit} variant="outline" size="sm" data-testid="button-cancel-edit">
                    Cancel
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 dark:text-white">{state.username}</span>
                  <Button onClick={() => setEditingUsername(true)} variant="outline" size="sm" data-testid="button-edit-username">
                    Edit
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-success-500 to-success-600 rounded-xl p-4 text-white" data-testid="stats-total">
            <div className="text-sm opacity-90">Total Expenses</div>
            <div className="text-xl font-bold" data-testid="stats-total-amount">
              {formatCurrency(totalExpenses)}
            </div>
            <div className="text-xs opacity-80 mt-1" data-testid="stats-transaction-count">
              {state.expenses.length} transactions
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-warning-500 to-warning-600 rounded-xl p-4 text-white" data-testid="stats-monthly">
            <div className="text-sm opacity-90">This Month</div>
            <div className="text-xl font-bold" data-testid="stats-monthly-amount">
              {formatCurrency(monthlyExpenses)}
            </div>
            <div className="text-xs opacity-80 mt-1">Last 30 days</div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Categories</h3>
          {topCategories.length === 0 ? (
            <div className="text-center py-6 text-gray-500 dark:text-gray-400">
              <i className="fas fa-chart-bar text-2xl mb-2 opacity-50"></i>
              <p>No category data available</p>
            </div>
          ) : (
            <div className="space-y-3" data-testid="top-categories">
              {topCategories.map((category, index) => (
                <div key={category.category} className="flex items-center justify-between" data-testid={`category-item-${category.category}`}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getCategoryColorClass(category.category)}`}>
                      <i className={`${getCategoryIcon(category.category)} text-sm`}></i>
                    </div>
                    <span className="text-gray-900 dark:text-white font-medium">
                      {getCategoryLabel(category.category)}
                    </span>
                  </div>
                  <span className="text-gray-900 dark:text-white font-bold" data-testid={`category-amount-${category.category}`}>
                    {formatCurrency(category.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* App Settings */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-900 dark:text-white">Dark Mode</span>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={toggleTheme}
                data-testid="switch-dark-mode"
              />
            </div>
            <div>
              <Label htmlFor="currency" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Currency
              </Label>
              <Select
                onValueChange={(value: CurrencyCode) => {
                  setCurrency(value);
                  toast({
                    title: 'Success!',
                    description: `Currency changed to ${currencies.find(c => c.code === value)?.name}`,
                  });
                }}
                value={state.currency}
              >
                <SelectTrigger className="w-full" data-testid="select-currency">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.code} value={currency.code} data-testid={`option-currency-${currency.code}`}>
                      {currency.symbol} {currency.name} ({currency.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Export Data Button */}
        <Button 
          onClick={handleExportData}
          variant="outline"
          className="w-full"
          data-testid="button-export-data"
        >
          <i className="fas fa-download mr-2"></i>
          Export Data
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
