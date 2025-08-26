# ExpenseTracker Mobile App

## Overview

ExpenseTracker is a mobile-first expense tracking application built as a full-stack React application. The app provides a clean, mobile-optimized interface for users to track their expenses, categorize spending, and visualize their financial data through charts and summaries. It features a responsive design that simulates a mobile app experience with bottom navigation and card-based layouts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Technologies:**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** for server state management, caching, and data synchronization

**UI & Styling:**
- **Tailwind CSS** for utility-first styling with custom design system
- **shadcn/ui** component library built on Radix UI primitives
- **Recharts** for data visualization and expense charts
- **React Hook Form** with Zod validation for form handling
- Mobile-first responsive design with simulated mobile layout

**State Management:**
- React Context API for global state (ExpenseContext, ThemeContext)
- Local reducer pattern for complex state logic
- TanStack Query for server state caching and synchronization
- Local storage integration for persistence

### Backend Architecture

**Server Framework:**
- **Express.js** server with TypeScript
- RESTful API design with proper HTTP status codes
- Custom middleware for request logging and error handling
- Development-only Vite integration for SSR and HMR

**Data Layer:**
- **Drizzle ORM** for database operations and schema management
- **Zod** schemas for runtime type validation
- In-memory storage implementation for development with seed data
- Prepared for PostgreSQL integration via Neon Database

**API Design:**
- CRUD operations for expenses (`/api/expenses/*`)
- Validation using shared Zod schemas
- Proper error handling and response formatting
- Structured JSON responses with consistent error messages

### Development & Build System

**Configuration:**
- **TypeScript** with strict mode and path mapping
- **ESBuild** for server-side bundling in production
- **Vite** development server with custom plugins for error handling
- Shared schema definitions between client and server

**Project Structure:**
- Monorepo structure with `client/`, `server/`, and `shared/` directories
- Path aliases configured for clean imports (`@/`, `@shared/`)
- Separate build outputs for client and server code

### Design Patterns & Features

**Mobile-First Design:**
- Simulated mobile app experience with status bar and constrained width
- Bottom navigation pattern for primary app navigation
- Card-based layouts optimized for touch interactions
- Dark/light theme support with system preference detection

**Data Categories:**
- Predefined expense categories with icons and colors
- Category-based spending visualization
- Emoji-enhanced category labels for better UX

**User Experience:**
- Toast notifications for user feedback
- Loading states and error handling
- Form validation with real-time feedback
- Data export functionality for user data portability

## External Dependencies

### Database & Storage
- **@neondatabase/serverless** - Neon Database serverless driver for PostgreSQL
- **connect-pg-simple** - PostgreSQL session store (configured but not actively used)
- **Drizzle Kit** - Database migration and schema management tools

### UI & Design System
- **@radix-ui/** - Complete set of unstyled, accessible UI primitives
- **Recharts** - React charting library for data visualization
- **Lucide React** - Icon library with consistent design
- **class-variance-authority** - Type-safe variant API for component styling

### Form & Validation
- **React Hook Form** - Performant forms with minimal re-renders
- **@hookform/resolvers** - Validation resolver integrations
- **Zod** - TypeScript-first schema validation

### Development Tools
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error reporting
- **@replit/vite-plugin-cartographer** - Development tooling for Replit environment
- **date-fns** - Modern JavaScript date utility library
- **nanoid** - URL-safe unique string ID generator

### Utility Libraries
- **clsx** & **tailwind-merge** - Conditional className utilities
- **cmdk** - Command palette component (available but not implemented)
- **embla-carousel-react** - Touch-friendly carousel component

The application is designed to be easily deployable to Replit with integrated development tooling, while maintaining the flexibility to be deployed to other platforms with minimal configuration changes.