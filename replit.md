# WebCraft Pro - Visual Website Builder

## Overview

WebCraft Pro is a comprehensive visual website building platform that allows users to create professional websites through an intuitive drag-and-drop interface. The application features a modern web-based editor with real-time preview capabilities, component library, template system, responsive design tools, and advanced professional features including animation studio, integration hub, collaboration tools, and code export capabilities. Built as a full-stack application with React frontend and Express backend, it provides a complete solution for visual web development without requiring coding knowledge.

## Recent Changes (Latest Update)

✓ **Advanced Features Integration** - Added comprehensive professional-grade features:
- **Template Library** - Professional website templates with search and categorization
- **Asset Manager** - Stock photo library and asset organization with upload capabilities  
- **Responsive Designer** - Advanced breakpoint management and layout inspector
- **Animation Studio** - Professional animations with timeline editor and custom keyframes
- **Integration Hub** - Third-party service connections (Analytics, Email, Payments, CRM)
- **Team Collaboration** - Real-time editing, comments, and project sharing
- **Code Exporter** - Multi-format export (React, Vue, HTML, WordPress, Shopify)
- **Advanced Features Hub** - Centralized access panel with floating trigger button

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Custom component system built on Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Pattern**: RESTful API design with `/api` prefix routing
- **Development**: Hot reload with Vite integration in development mode
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations

### Database & ORM
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured through Neon serverless
- **Schema Management**: Drizzle Kit for migrations and schema changes
- **Connection**: Environment-based database URL configuration

### Component System
- **Design System**: Comprehensive UI component library based on Radix UI
- **Theming**: CSS custom properties with light/dark mode support
- **Layout**: Flexible grid and container system for responsive layouts
- **Form Handling**: React Hook Form with Zod validation
- **Accessibility**: ARIA compliant components from Radix UI foundation

### Visual Editor Features
- **Canvas System**: Multi-device preview (desktop, tablet, mobile) with zoom controls
- **Component Sidebar**: Categorized component library (layout, content, interactive)
- **Properties Panel**: Real-time property editing with visual feedback
- **Template System**: Pre-built templates for quick project initialization
- **Asset Management**: Stock photo integration and asset library

### Authentication & Sessions
- **Session Storage**: PostgreSQL-based sessions using connect-pg-simple
- **User Schema**: Username/password authentication with UUID primary keys
- **Security**: Password hashing and secure session management

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React routing
- **react-hook-form**: Form state management and validation
- **zod**: Runtime type validation and schema definition

### UI Component Libraries
- **@radix-ui/***: Accessible primitive components (dialogs, dropdowns, navigation, etc.)
- **lucide-react**: Icon library for consistent iconography
- **class-variance-authority**: Component variant management
- **tailwind-merge**: Utility for merging Tailwind classes

### Database & Backend
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Migration and schema management tools
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **connect-pg-simple**: PostgreSQL session store for Express

### Development Tools
- **vite**: Build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional class name utility
- **nanoid**: Unique ID generation
- **embla-carousel-react**: Carousel/slider components

### Visual Editor Specific
- **cmdk**: Command palette interface
- **input-otp**: OTP input components
- **react-day-picker**: Calendar and date picker components
- **vaul**: Drawer/sheet components for mobile interfaces