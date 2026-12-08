# QueueLess

**A digital queue-management application built with Spring Boot, PostgreSQL, and React.**

QueueLess aims to replace physical waiting lines with digital tickets. Visitors will be able to join a service queue and follow their position, while authenticated employees manage tickets for their institution.

> **Project status:** MVP in development. The employee login/session flow and institution-scoped service listing are connected to the backend. Visitor screens are currently UI demos, and the employee dashboard does not yet display live ticket data. Real-time updates, visitor cancellation, full queue authorization, and Azure deployment are planned—not implemented.

## Preview

| Visitor — Get Ticket | Employee — Dashboard |
| --- | --- |
| ![Get Ticket screen reference](frontend/public/%C3%89cran%20QueueLess%20%E2%80%93%20Ticket%20de%20file%20d%E2%80%99attente.png) | ![Employee dashboard screen reference](frontend/public/Tableau%20de%20bord%20de%20gestion%20des%20files%20d%E2%80%99attente.png) |

*These images are UI design references committed to the repository, not proof that every displayed action is functional.*

## Tech stack

| Layer | Technologies |
| --- | --- |
| Backend | Java 21, Spring Boot, Spring Web MVC, Spring Security, Spring Data JPA |
| Database | PostgreSQL, Hibernate |
| Frontend | React, JavaScript, Vite, Material UI (MUI), React Router |
| Build & testing | Maven Wrapper, JUnit, Mockito; npm, ESLint |
| Deployment target | Microsoft Azure (planned) |

The frontend and backend are separate applications in this repository.

## Current features

**Backend**
- Issue a ticket for an open queue; track a ticket by its tracking token.
- List waiting tickets in FIFO order and provide endpoints to call, complete, or skip tickets.
- Store institutions, services, queues, tickets, and employees in PostgreSQL.
- Authenticate employees with Spring Security sessions and BCrypt password hashes.
- Provide authenticated employee profile and institution-scoped service/queue listings.
- Apply role-based access to employee actions; **institution-level authorization for those actions is still pending**.

**Frontend**
- Responsive visitor screens for ticket request, confirmation, and tracking (**demo data/actions**).
- Employee login/logout connected to Spring Security and a protected dashboard route.
- Show the authenticated employee's institution and fetch its available services/queue statuses.
- Reusable dashboard cards for statistics, called tickets, and waiting tickets; **real database-driven dashboard state is still in progress**.

## Run locally

### Requirements

- JDK 21
- PostgreSQL running locally
- Node.js and npm compatible with the repository's Vite version
- Windows CMD examples below (also usable from the VS Code terminal when its profile is **Command Prompt**)

### 1. Create the database

Create an empty PostgreSQL database named `queuelessdb` (for example, using pgAdmin or `psql`). The backend expects a database at `localhost:5432`.

### 2. Start the backend

From the repository root, in **CMD**:

```bat
cd backend
set "DB_USERNAME=postgres"
set "DB_PASSWORD=YOUR_POSTGRES_PASSWORD"
mvnw.cmd spring-boot:run
```

The API runs at **http://localhost:8080** by default.

**Optional: development employee.** The existing `DevEmployeeSeeder` runs only with the `dev` Spring profile and the seeding property enabled. Set the following in the *same CMD session* before starting the backend:

```bat
set "SPRING_PROFILES_ACTIVE=dev"
set "QUEUELESS_DEV_SEED_EMPLOYEE=true"
set "QUEUELESS_DEV_EMPLOYEE_EMAIL=employee@queueless.local"
set "QUEUELESS_DEV_EMPLOYEE_PASSWORD=CHOOSE_A_STRONG_LOCAL_PASSWORD"
set "QUEUELESS_DEV_EMPLOYEE_INSTITUTION_ID=1"
mvnw.cmd spring-boot:run
```

The institution ID must exist. The application's sample-data loader can create a sample institution on an empty database. The seeder does **not** change the password of an existing employee. Never commit credentials or use the dev seeder in production.

> The current local JPA setting is `spring.jpa.hibernate.ddl-auto=update`. It is intended for development; production should use reviewed schema migrations and a non-destructive configuration.

### 3. Start the frontend

In a **second CMD terminal**, from the repository root:

```bat
cd frontend
npm ci
npm run dev
```

Open **http://localhost:5173** for the visitor UI or **http://localhost:5173/employee/login** for employee login.

Vite proxies `/api`, `/login`, and `/logout` requests to the Spring Boot backend on port 8080.

## API overview

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/tickets` | Public | Issue a ticket |
| `GET` | `/api/tickets/{trackingToken}` | Public | Track a ticket |
| `GET` | `/api/queues/{queueId}/tickets` | Public | List waiting tickets |
| `GET` | `/api/auth/csrf` | Public | Obtain a CSRF token |
| `POST` | `/login` | Public | Employee session login (form data + CSRF) |
| `POST` | `/logout` | Authenticated session | End the session (CSRF required) |
| `GET` | `/api/employees/me` | Employee | Read current employee profile |
| `GET` | `/api/employees/me/services` | Employee | List their institution's services and queues |
| `POST` | `/api/queues/{queueId}/call-next` | Employee | Call oldest waiting ticket |
| `PATCH` | `/api/tickets/{ticketId}/complete` | Employee | Complete called ticket |
| `PATCH` | `/api/tickets/{ticketId}/skip` | Employee | Skip called ticket |

**Security warning:** Existing employee ticket-operation endpoints require the employee role but do not yet verify that the target ticket or queue belongs to the employee's institution. Do not expose this build as a production service.

## Project structure

```text
QueueLess/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/arssekal/QueueLess/
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── entity/
│       │   ├── repository/
│       │   ├── security/
│       │   └── service/
│       └── test/
├── frontend/
│   ├── public/                # UI reference images
│   └── src/
│       ├── components/layout/
│       ├── features/visitor/
│       ├── features/employee/
│       └── theme/
└── README.md
```

## Tests

From `backend/` in CMD:

```bat
mvnw.cmd test
```

From `frontend/`:

```bat
npm run lint
npm run build
```

Automated test coverage is still being expanded, particularly for queue ownership, concurrent issuance/call-next, and authentication. These commands are provided for local verification; this README does not claim a passing CI build.

## Roadmap

- [x] Relational data model and initial ticket REST endpoints
- [x] Employee session authentication and protected login UI
- [x] Institution-scoped employee service listing
- [ ] Authenticated queue snapshot and real dashboard data
- [ ] Institution-level authorization for **all** employee ticket operations
- [ ] Concurrency and database-invariant hardening
- [ ] Connect visitor ticket issuance and tracking screens to the API
- [ ] Visitor ticket cancellation with tracking-token authorization
- [ ] Employee queue opening/closing backed by the API
- [ ] Reliable real-time ticket and queue updates
- [ ] Expanded automated tests and Azure deployment

## Project scope

QueueLess is being developed as a focused MVP: digital ticket issuance, FIFO processing, secure employee queue management, and live ticket tracking. Appointments, payments, SMS notifications, priority queues, AI features, and automatic daily ticket-number resets are outside the current scope.
