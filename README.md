# 🔐 NestJS Auth REST API

A complete **User Authentication & CRUD REST API** built with **NestJS**, **MongoDB (Mongoose)**, and **bcrypt** for password hashing. This project provides user registration with encrypted passwords and full CRUD operations on user records.

---

## ✨ Features

- 🚀 **NestJS Framework** — Scalable & modular Node.js framework
- 🗄️ **MongoDB + Mongoose** — NoSQL database with schema-based modeling
- 🔒 **Password Hashing** — Secure password encryption using bcrypt
- ✅ **Validation** — Request validation with class-validator & class-transformer
- 📁 **Modular Architecture** — Clean separation of Auth, User modules
- 🕐 **Timestamps** — Auto-generated `createdAt` & `updatedAt` fields

---

## 📁 Project Structure

```
nestjs-auth-crud-api/
├── src/
│   ├── auth/
│   │   ├── dto/                        # Data Transfer Objects (DTOs)
│   │   ├── auth.controller.ts          # Auth route handlers
│   │   ├── auth.controller.spec.ts     # Auth controller tests
│   │   ├── auth.module.ts              # Auth module definition
│   │   ├── auth.service.ts             # Auth business logic
│   │   └── auth.service.spec.ts        # Auth service tests
│   ├── user/
│   │   ├── schemas/
│   │   │   └── user.schema.ts          # Mongoose User schema
│   │   ├── user.module.ts              # User module definition
│   │   ├── user.service.ts             # User database operations
│   │   └── user.service.spec.ts        # User service tests
│   ├── app.controller.ts               # Root controller
│   ├── app.controller.spec.ts          # Root controller tests
│   ├── app.module.ts                   # Root module
│   ├── app.service.ts                  # Root service
│   └── main.ts                         # Application entry point
├── test/                               # E2E tests
├── .env                                # Environment variables (git ignored)
├── .env.example                        # Environment variables template
├── .gitignore                          # Git ignore rules
├── .prettierrc                         # Prettier configuration
├── eslint.config.mjs                   # ESLint configuration
├── nest-cli.json                       # NestJS CLI configuration
├── package.json                        # Dependencies & scripts
├── tsconfig.json                       # TypeScript configuration
└── tsconfig.build.json                 # TypeScript build configuration
```

---

## 🛠️ Tech Stack

| Technology         | Purpose                    |
| ------------------ | -------------------------- |
| **NestJS v11**     | Backend framework          |
| **MongoDB**        | NoSQL Database             |
| **Mongoose v9**    | MongoDB ODM                |
| **bcrypt**         | Password hashing           |
| **class-validator**| DTO validation             |
| **TypeScript**     | Type-safe development      |
| **Jest**           | Unit & E2E testing         |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **MongoDB** running locally or a cloud MongoDB URI

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/nestjs-auth-crud-api.git
cd nestjs-auth-crud-api

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env
# Edit .env with your MongoDB URI

# 4. Start the development server
npm run start:dev
```

The server will start at **http://localhost:3000**

---

## ⚙️ Environment Variables

| Variable       | Description               | Default                                  |
| -------------- | ------------------------- | ---------------------------------------- |
| `PORT`         | Server port               | `3000`                                   |
| `MONGODB_URI`  | MongoDB connection string | `mongodb://localhost:27017/project1`     |

---

## 📡 API Endpoints

### Auth Routes

| Method   | Endpoint            | Description              | Body                                      |
| -------- | ------------------- | ------------------------ | ----------------------------------------- |
| `POST`   | `/auth/register`    | Register a new user      | `{ "name", "email", "pass" }`            |
| `GET`    | `/auth/users`       | Get all users            | —                                         |
| `GET`    | `/auth/users/:id`   | Get a user by ID         | —                                         |
| `PUT`    | `/auth/users/:id`   | Update user name         | `{ "name" }`                             |
| `DELETE` | `/auth/users/:id`   | Delete a user            | —                                         |

### Example Request — Register User

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "Preneel", "email": "preneel@example.com", "pass": "secret123"}'
```

### Example Response

```json
{
  "name": "Preneel",
  "email": "preneel@example.com",
  "pass": "$2b$10$hashed_password_here",
  "_id": "665e...",
  "createdAt": "2026-06-10T08:00:00.000Z",
  "updatedAt": "2026-06-10T08:00:00.000Z",
  "__v": 0
}
```

---

## 📜 Available Scripts

| Script              | Command                | Description                      |
| ------------------- | ---------------------- | -------------------------------- |
| **Dev Server**      | `npm run start:dev`    | Start with hot-reload            |
| **Production**      | `npm run start:prod`   | Start production build           |
| **Build**           | `npm run build`        | Compile TypeScript               |
| **Lint**            | `npm run lint`         | Run ESLint                       |
| **Format**          | `npm run format`       | Run Prettier                     |
| **Unit Tests**      | `npm run test`         | Run unit tests                   |
| **E2E Tests**       | `npm run test:e2e`     | Run end-to-end tests             |
| **Test Coverage**   | `npm run test:cov`     | Generate test coverage report    |

---

## 📂 User Schema

```typescript
@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  pass: string;   // bcrypt hashed
}
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is **UNLICENSED** — for personal/educational use.

---

## 👤 Author

**Preneel**

---

> Built with ❤️ using [NestJS](https://nestjs.com/)
