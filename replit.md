# BonaFide Bakes - Artisanal Bakery Website

## Overview

BonaFide Bakes is a full-stack web application for an artisanal bakery business. The application serves as a marketing website featuring company values, product showcase, and customer contact functionality. Built as a modern single-page application with a React frontend and Express backend, it emphasizes beautiful design, smooth user experience, and effective customer engagement through contact form submissions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system featuring bakery-themed colors (gold/cream palette) and glassmorphism effects
- **UI Components**: Comprehensive component library built on Radix UI primitives with shadcn/ui patterns
- **State Management**: TanStack Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Logging**: Request/response logging with performance metrics

### Data Storage
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for production) with Neon Database serverless driver
- **Schema**: User management and contact message storage with proper relationships
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Migrations**: Drizzle Kit for database schema migrations

### Development & Build System
- **Build Tool**: Vite with React plugin for fast development and optimized production builds
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Code Quality**: ESBuild for server-side bundling and optimized production builds
- **Development Server**: Vite dev server with HMR (Hot Module Replacement) integration
- **Replit Integration**: Custom plugins for Replit environment with runtime error overlay

### Key Features
- **Marketing Website**: Multi-section landing page with hero, values, products, and contact sections
- **Contact System**: Full contact form with validation, submission handling, and admin retrieval
- **Responsive Design**: Mobile-first approach with glassmorphism design language
- **Performance**: Optimized images, lazy loading, and efficient React patterns
- **User Experience**: Smooth scrolling navigation, countdown timers, and toast notifications

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with Zod resolvers
- **Routing**: Wouter for lightweight routing
- **State Management**: TanStack React Query for server state
- **UI Framework**: Radix UI component primitives for accessible components

### Database & Backend
- **Database**: Neon Database serverless PostgreSQL driver
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Validation**: Zod for runtime type validation and schema definitions
- **Session Management**: Connect PG Simple for PostgreSQL session storage

### Styling & UI
- **CSS Framework**: Tailwind CSS with PostCSS and Autoprefixer
- **Component Styling**: Class Variance Authority for component variants
- **Utility Libraries**: clsx and tailwind-merge for conditional styling
- **Icons**: Lucide React for consistent iconography

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Bundling**: ESBuild for server-side bundling
- **Replit Tools**: Replit-specific plugins for development environment integration
- **Font Loading**: Google Fonts (Inter) for typography

### Additional Features
- **Date Handling**: date-fns for date manipulation and formatting
- **Image Optimization**: Unsplash integration for high-quality product imagery
- **Interactive Elements**: Embla Carousel for image carousels and CMDK for command interfaces