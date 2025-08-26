import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertExpenseSchema, categories } from '@shared/schema';
import { useExpense } from '@/contexts/expense-context';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { z } from 'zod';
import { format } from 'date-fns';

const formSchema = insertExpenseSchema.extend({
  amount: z.string().min(1, 'Amount is required').refine(
    (val) => !isNaN(Number(val)) && Number(val) > 0,
    'Amount must be a positive number'
  ),
});

type FormData = z.infer<typeof formSchema>;

const AddExpensePage: React.FC = () => {
  const { addExpense, state, formatCurrency } = useExpense();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: '',
      category: '',
      description: '',
      date: new Date(),
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await addExpense({
        ...data,
        amount: data.amount,
      });
      
      toast({
        title: 'Success!',
        description: 'Expense added successfully',
      });
      
      form.reset({
        amount: '',
        category: '',
        description: '',
        date: new Date(),
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to add expense. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const clearForm = () => {
    form.reset({
      amount: '',
      category: '',
      description: '',
      date: new Date(),
    });
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4">
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white" data-testid="page-title">
            Add New Expense
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track your spending easily</p>
        </div>
      </header>

      <div className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="add-expense-form">
          {/* Amount Input */}
          <div>
            <Label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Amount
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-500 dark:text-gray-400 text-lg">
                {state.currency === 'USD' ? '$' : state.currency === 'INR' ? '₹' : state.currency === 'EUR' ? '€' : state.currency === 'GBP' ? '£' : state.currency === 'JPY' ? '¥' : '$'}
              </span>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                className="pl-8 pr-4 py-3 text-lg"
                {...form.register('amount')}
                data-testid="input-amount"
              />
            </div>
            {form.formState.errors.amount && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1" data-testid="error-amount">
                {form.formState.errors.amount.message}
              </p>
            )}
          </div>

          {/* Category Dropdown */}
          <div>
            <Label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </Label>
            <Select onValueChange={(value) => form.setValue('category', value)} value={form.watch('category')}>
              <SelectTrigger className="w-full" data-testid="select-category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value} data-testid={`option-category-${category.value}`}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.category && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1" data-testid="error-category">
                {form.formState.errors.category.message}
              </p>
            )}
          </div>

          {/* Description Input */}
          <div>
            <Label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="What did you spend on?"
              className="w-full"
              {...form.register('description')}
              data-testid="input-description"
            />
            {form.formState.errors.description && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1" data-testid="error-description">
                {form.formState.errors.description.message}
              </p>
            )}
          </div>

          {/* Date Picker */}
          <div>
            <Label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Date
            </Label>
            <Input
              id="date"
              type="datetime-local"
              className="w-full"
              value={format(form.watch('date') || new Date(), "yyyy-MM-dd'T'HH:mm")}
              onChange={(e) => form.setValue('date', new Date(e.target.value))}
              data-testid="input-date"
            />
            {form.formState.errors.date && (
              <p className="text-red-600 dark:text-red-400 text-sm mt-1" data-testid="error-date">
                {form.formState.errors.date.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-4"
            disabled={state.isLoading}
            data-testid="button-submit"
          >
            {state.isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Adding...
              </>
            ) : (
              <>
                <i className="fas fa-plus mr-2"></i>
                Add Expense
              </>
            )}
          </Button>

          {/* Clear Button */}
          <Button 
            type="button" 
            variant="outline"
            className="w-full"
            onClick={clearForm}
            data-testid="button-clear"
          >
            Clear Form
          </Button>
        </form>

        {state.error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-lg p-4 mt-6">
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

export default AddExpensePage;
