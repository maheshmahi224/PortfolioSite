# Overview

This is a futuristic portfolio website built for G. Tharak Varma, showcasing a cyber-themed design with modern web technologies. The application presents a personal portfolio with sections for education, skills, projects, certifications, and contact information, featuring a dark/light theme toggle and interactive particle animations. The website is built as a full-stack application with a React frontend and Express backend, though currently functions as a single-page application focused on portfolio presentation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with custom cyber-themed color variables and animations
- **UI Components**: Radix UI components wrapped in shadcn/ui for consistent, accessible design system
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Context for theme management, TanStack Query for server state
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Development**: tsx for TypeScript execution in development
- **API Structure**: RESTful API pattern with `/api` prefix (currently minimal implementation)
- **Middleware**: Custom logging, JSON parsing, and error handling
- **File Serving**: Vite dev server integration for development, static file serving for production

## Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Simple user table structure with username/password fields
- **In-Memory Fallback**: MemStorage class for development without database dependency
- **Migrations**: Drizzle Kit for schema management and migrations

## Theme System
- **Theme Provider**: React Context-based theme management with localStorage persistence
- **CSS Variables**: Dynamic theme switching using CSS custom properties
- **Color Scheme**: Cyber-themed palette with blue accents, supporting both dark and light modes
- **Animations**: Custom CSS animations for cyber effects, particle systems, and UI transitions

## Component Structure
- **Layout Components**: Navigation, Hero, About, Education, Skills, Projects, Certifications, Contact, Footer
- **Interactive Elements**: Particle background, holographic certificate display, animated skill bars
- **Form Handling**: React Hook Form with Zod validation for contact forms
- **Responsive Design**: Mobile-first approach with responsive breakpoints

# External Dependencies

## Core Frontend Libraries
- **React Ecosystem**: React 18, React DOM, React Hook Form with resolvers
- **UI Framework**: Radix UI primitives, shadcn/ui components, class-variance-authority for styling variants
- **Styling**: Tailwind CSS, clsx for conditional classes
- **State Management**: TanStack React Query for server state, custom context for app state
- **Icons**: Lucide React for consistent iconography

## Backend Dependencies
- **Server**: Express.js for HTTP server, connect-pg-simple for PostgreSQL session store
- **Database**: Drizzle ORM, @neondatabase/serverless for database connection
- **Development**: tsx for TypeScript execution, esbuild for production builds
- **Validation**: Zod for runtime type checking and validation

## Development Tools
- **Build System**: Vite with React plugin, PostCSS with Autoprefixer
- **TypeScript**: Full TypeScript support with strict configuration
- **Replit Integration**: Replit-specific plugins for development environment
- **Fonts**: Google Fonts (Roboto, Lato) for typography
- **Utilities**: date-fns for date handling, nanoid for unique ID generation

## Database Configuration
- **Provider**: Neon PostgreSQL serverless database
- **Connection**: Environment variable based configuration (DATABASE_URL)
- **Schema Management**: Drizzle Kit for migrations and schema updates
- **Development Fallback**: In-memory storage implementation for local development