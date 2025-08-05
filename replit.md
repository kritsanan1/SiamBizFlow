# Overview

This is a Thai social media management platform called "ThaiSocial Pro" (also known as "ContentOS") that allows users to manage multiple social media platforms from a single dashboard. The application provides content scheduling, comment management, team collaboration, pricing page creation, and LINE notification integration specifically designed for the Thai market.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom Thai-specific color schemes and mobile-first responsive design
- **Internationalization**: Thai language support with custom fonts (Kanit, Sarabun)

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL with connection pooling
- **API Design**: RESTful API with structured error handling and logging middleware
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple

## Data Storage Solutions
- **Primary Database**: PostgreSQL hosted on Neon serverless platform
- **ORM**: Drizzle ORM with schema-first approach
- **Migrations**: Drizzle Kit for database schema migrations
- **Schema Design**: Comprehensive schema including users, posts, comments, pricing pages, LINE notifications, and team members with proper relationships

## Authentication and Authorization
- **User Management**: Role-based access control with customizable permissions
- **Team Collaboration**: Multi-user support with team member management
- **Session Handling**: Server-side session management with PostgreSQL storage
- **Permission System**: Granular permissions stored as JSON objects for flexible access control

## External Dependencies

### Social Media Integration
- **Ayrshare API**: Primary social media posting service supporting Facebook, Instagram, TikTok, Twitter, LinkedIn, YouTube, and Google Business Profile
- **Multi-platform Publishing**: Unified API for posting to multiple social networks simultaneously
- **Scheduling**: Advanced post scheduling capabilities with calendar integration

### Messaging and Notifications
- **LINE Messaging API**: Native LINE integration for notifications and customer communication
- **Real-time Updates**: WebSocket-like functionality for live comment monitoring
- **Notification System**: Comprehensive notification management for team alerts

### Development and Monitoring
- **Replit Integration**: Development environment optimization with Replit-specific plugins
- **Performance Monitoring**: Lighthouse metrics integration for performance tracking
- **Analytics**: Custom analytics tracking with Supabase integration for user behavior analysis

### UI and UX Libraries
- **Component System**: Radix UI for accessible, unstyled components
- **Animation**: Class Variance Authority for component variants
- **Form Handling**: React Hook Form with Zod validation
- **Date Management**: date-fns for internationalized date formatting
- **Icons**: Lucide React for consistent iconography

### Mobile Optimization
- **Responsive Design**: Mobile-first approach with Thai mobile usage patterns
- **Touch Optimization**: Enhanced touch targets and mobile-specific interactions
- **Performance**: Optimized for mobile networks common in Thailand