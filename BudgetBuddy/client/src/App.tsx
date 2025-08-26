import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/theme-context";
import { ExpenseProvider } from "@/contexts/expense-context";
import MobileLayout from "@/components/layout/mobile-layout";
import HomePage from "@/pages/home";
import AddExpensePage from "@/pages/add-expense";
import ProfilePage from "@/pages/profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/add-expense" component={AddExpensePage} />
      <Route path="/profile" component={ProfilePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ExpenseProvider>
          <TooltipProvider>
            <Toaster />
            <MobileLayout>
              <Router />
            </MobileLayout>
          </TooltipProvider>
        </ExpenseProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
