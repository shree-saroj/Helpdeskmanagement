# Help Desk Management System

A web-based support ticket management application built with Next.js and TypeScript. The system provides a central place for customers to submit support requests and for support staff to manage, assign, track, and respond to those requests.

**Repository:** [Helpdeskmanagement](https://github.com/sudeep7regmi/Helpdeskmanagement)

## Overview

The Help Desk Management System is designed to simplify the process of handling customer support requests. Customers can create tickets, monitor their progress, and communicate with support staff through ticket comments. Support staff can manage incoming requests, assign tickets, update their status and priority, and maintain a record of ticket activities.

The application uses role-based access control to provide different functionality to customers and support staff.

## Features

### Customer

- Register and log in securely.
- Create support tickets with a subject, description, category, and priority.
- View and track personal tickets.
- Check ticket status and assigned support staff.
- View ticket conversation history.
- Add comments to ongoing tickets.

### Support Staff

- Log in to the support dashboard.
- View tickets submitted by customers.
- Search and filter tickets.
- Assign and reassign tickets to support staff.
- Update ticket status and priority.
- Respond to customer requests.
- View ticket comments and activity history.

### Dashboard and Ticket Management

- Dashboard statistics based on the authenticated user's role.
- Recent ticket overview.
- Ticket search by ticket number and subject.
- Filtering by status, category, priority, and date range.
- Server-side pagination.
- Ticket assignment history and activity tracking.
- Responsive dashboard navigation.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js App Router | Application framework and API Route Handlers |
| React | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive layouts |
| MySQL | Relational database |
| Prisma ORM | Database access and schema management |
| TanStack Query | API data fetching, caching, and mutations |
| Zustand | Shared client-side UI state |
| Zod | Request and input validation |
| jsonwebtoken | JWT-based authentication |
| bcryptjs | Password hashing |

## User Roles

The application supports two roles:

- **CUSTOMER:** Can create tickets and access only their own tickets and conversations.
- **SUPPORT_STAFF:** Can view and manage tickets across customers, assign tickets, and update ticket information.

Role permissions are checked on the server, not only through the user interface.

## Ticket Workflow

Tickets follow this status lifecycle:


OPEN → IN_PROGRESS → RESOLVED → CLOSED


A resolved ticket can be reopened by moving it back to `IN_PROGRESS`. Invalid status transitions are rejected.

Each ticket includes:

- Unique ticket number
- Subject and description
- Category and priority
- Creator and assigned support staff
- Creation and update timestamps
- Comments and conversation history
- Activity and assignment history

### Ticket Categories

- `SOFTWARE`
- `HARDWARE`
- `BILLING`
- `TECHNICAL_SUPPORT`
- `OTHERS`

### Priority Levels

- `LOW`
- `MEDIUM`
- `HIGH`
- `CRITICAL`

## Project Structure

The repository contains the Next.js application inside the `my-app` directory.


my-app/
├── components/
│   ├── dashboard/
│   │   └── dashboard-shell.tsx
│   └── providers/
│       └── query-provider.tsx
├── hooks/
│   ├── use-add-comment.ts
│   ├── use-assign-ticket.ts
│   ├── use-create-ticket.ts
│   ├── use-current-user.ts
│   ├── use-dashboard-stats.ts
│   ├── use-login.ts
│   ├── use-logout.ts
│   ├── use-register.ts
│   ├── use-staff.ts
│   ├── use-ticket.ts
│   └── use-update-ticket.ts
├── lib/
│   ├── api/
│   │   ├── auth.ts
│   │   └── tickets.ts
│   ├── auth/
│   │   ├── api-session.ts
│   │   ├── jwt.ts
│   │   ├── password.ts
│   │   └── session.ts
│   ├── validations/
│   │   ├── auth.ts
│   │   └── ticket.ts
│   └── prisma.ts
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── public/
├── src/
│   ├── app/
│   │   ├── (frontend)/
│   │   ├── api/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── application/
│   │   └── ticket/
│   ├── domain/
│   │   └── ticket/
│   └── infrastructure/
│       └── ticket/
├── store/
│   └── ticket-ui-store.ts
├── .env.example
├── next.config.ts
├── package.json
├── prisma7.config.ts
└── tsconfig.json


The project uses a layered structure for selected ticket operations:

- **Domain:** Contains ticket business rules, including status transition validation.
- **Application:** Contains ticket use-case logic.
- **Infrastructure:** Handles database operations through repositories.
- **Presentation:** Contains the Next.js pages and API Route Handlers.

Some API Route Handlers access Prisma directly, so the implementation is partially layered rather than a complete Clean Architecture separation.

## Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MySQL
- Git

### 1. Clone the repository


git clone https://github.com/sudeep7regmi/Helpdeskmanagement.git
cd Helpdeskmanagement/my-app


### 2. Install dependencies


npm install


### 3. Configure environment variables

Create a `.env` file inside the `my-app` directory.

Add the following variables:

DATABASE_USER=root
DATABASE_PASSWORD=mysqlPassword
DATABASE_NAME=hdm
JWT_SECRET="Long_JWT_Secret_of_Own"


Replace the database credentials with your local MySQL configuration. Use a strong, private value for `JWT_SECRET`.


### 4. Create the database

Create the database in MySQL:


CREATE DATABASE hdm;


### 5. Generate Prisma Client and run migrations

From the `my-app` directory, run:


npx prisma generate
npx prisma migrate dev


These commands generate the Prisma Client and apply the database migrations.

### 6. Seed the support staff account

Run:


npx tsx prisma/seed.ts


The seed script creates the support staff account if it does not already exist.

### 7. Start the development server


npm run dev


Open [http://localhost:3000](http://localhost:3000) in your browser.

### Run with Docker Compose

From `my-app`, copy `.env.example` to `.env` and set private values for
`DATABASE_PASSWORD`, `MYSQL_ROOT_PASSWORD`, and `JWT_SECRET`. Then build and
start the application and its MySQL database. If host port `3307` is already
in use, change `MYSQL_PORT` in `.env`:


docker compose up --build


Open [http://localhost:3000](http://localhost:3000). Compose applies pending
Prisma migrations before starting the application.

## Demo Credentials

**Support Staff**

| Field | Value |
|---|---|
| Email | `staff@helpdesk.com` |
| Password | `Staff@123` |
| Role | `SUPPORT_STAFF` |

**Customer**

| Field | Value |
|---|---|
| Email | `customer@helpdesk.com` |
| Password | `Customer@123` |
| Role | `CUSTOMER` |


Customers can create their own accounts through the registration page.


## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a customer |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve the current user |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/tickets` | Retrieve tickets with filtering and pagination |
| POST | `/api/tickets` | Create a new ticket |
| GET | `/api/tickets/[id]` | Retrieve ticket details |
| PATCH | `/api/tickets/[id]` | Update ticket status or priority |
| POST | `/api/tickets/[id]/comments` | Add a ticket comment |
| PATCH | `/api/tickets/[id]/assign` | Assign or reassign a ticket |
| GET | `/api/staff` | Retrieve support staff |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |

## Database Design

The application uses MySQL with Prisma ORM.

The main database models are:

- **User:** Stores account information, role, and password hash.
- **Ticket:** Stores ticket details, status, priority, creator, and assigned staff.
- **TicketComment:** Stores messages associated with tickets and their authors.
- **TicketActivity:** Records important ticket events, including creation, assignment, comments, and changes.
- **TicketAssignment:** Maintains the history of ticket assignments.

Foreign-key relationships connect users, tickets, comments, activities, and assignments.

## Security and Validation

The application includes the following security measures:

- Passwords are hashed using bcryptjs.
- JWT authentication uses HTTP-only cookies.
- Protected API endpoints verify the authenticated user.
- Role-based authorization is enforced on the server.
- Customers cannot access other customers' tickets.
- Support-only operations are restricted to support staff.
- Zod validates request bodies and query parameters.
- Ticket status changes and other important actions are recorded in activity history.

## Future Improvements

Possible extensions include:

- Automated unit and integration tests.
- File attachments for support tickets.
- Email notifications for ticket updates.
- SLA tracking and overdue ticket alerts.
- More detailed reporting and analytics.
- Production deployment and monitoring.

## Author

**Sudeep Regmi**

GitHub: [sudeep7regmi](https://github.com/sudeep7regmi)

---

**Project:** Help Desk Management System  
**Repository:** [github.com/sudeep7regmi/Helpdeskmanagement](https://github.com/sudeep7regmi/Helpdeskmanagement)