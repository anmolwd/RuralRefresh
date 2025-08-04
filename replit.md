# Overview

RuralShores is a full-stack web application built to showcase a rural-focused socio-commercial initiative that creates employment opportunities in rural India. The application features a corporate website with multiple pages including services, client testimonials, leadership information, and contact functionality. It's built with a modern React frontend and Express.js backend, designed to highlight the company's mission of bringing jobs to villages rather than forcing rural migration to cities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with multiple pages (Home, About, Services, Centers, Clients, Contact, etc.)
- **UI Components**: Shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: React Query (TanStack Query) for server state management
- **Forms**: React Hook Form with Zod validation for form handling and validation
- **Styling**: Tailwind CSS with CSS variables for theming, custom animations, and responsive design

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API endpoints for contact form submissions and newsletter subscriptions
- **Validation**: Zod schemas for request validation shared between frontend and backend
- **Development**: Hot module replacement with Vite integration for development mode
- **Build Process**: ESBuild for server-side bundling in production

## Data Storage Solutions
- **Database**: PostgreSQL configured with Drizzle ORM
- **Connection**: Neon Database serverless connection (@neondatabase/serverless)
- **Migrations**: Drizzle Kit for database schema management
- **In-Memory Storage**: Temporary MemStorage implementation for user data during development

## Authentication and Authorization
- **Current State**: Basic user schema defined but no active authentication system implemented
- **Session Management**: Connect-pg-simple configured for PostgreSQL session storage (prepared for future implementation)

## Design Patterns
- **Component Architecture**: Reusable UI components with consistent prop interfaces
- **Shared Schema**: Common TypeScript types and Zod validation schemas shared between client and server
- **Error Handling**: Centralized error handling with toast notifications for user feedback
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

# External Dependencies

## Core Framework Dependencies
- **Vite**: Build tool and development server with React plugin
- **Express.js**: Web server framework for API endpoints
- **React 18**: Frontend framework with TypeScript support
- **Wouter**: Lightweight client-side routing library

## UI and Design
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI components for accessibility (@radix-ui/react-*)
- **Shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel/slider component library

## Database and Validation
- **Drizzle ORM**: Type-safe ORM for PostgreSQL with migration support
- **Neon Database**: Serverless PostgreSQL database provider
- **Zod**: TypeScript-first schema validation library
- **Drizzle-Zod**: Integration between Drizzle and Zod for schema validation

## State Management and API
- **React Query**: Server state management and caching (@tanstack/react-query)
- **React Hook Form**: Form handling and validation
- **Hookform Resolvers**: Integration between React Hook Form and Zod

## Development Tools
- **TypeScript**: Static type checking across the entire application
- **PostCSS**: CSS processing with Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Plugins**: Development environment integration (@replit/vite-plugin-*)

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx & class-variance-authority**: Conditional CSS class handling
- **cmdk**: Command palette component
- **nanoid**: Unique ID generation