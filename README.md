# 🛒 NestJS Generic CRUD E-Commerce API

A scalable, modular, and reusable RESTful API built with **NestJS**, **TypeORM**, and **MySQL**. This project demonstrates modern backend development practices by implementing generic CRUD operations, reusable business logic, centralized exception handling, request validation, standardized API responses, and efficient data management for an e-commerce application.

---

## 📖 About

The **NestJS Generic CRUD E-Commerce API** is a backend application developed to showcase clean architecture, modular design, and reusable service implementation using NestJS.

Instead of writing repetitive CRUD logic for every module, the project introduces a **generic `BaseService`** that encapsulates common database operations such as Create, Read, Update, Delete, Soft Delete, Restore, Pagination, Searching, and Sorting. Feature-specific services simply extend this base service and implement only their domain-specific business logic.

The application follows NestJS best practices by separating responsibilities into controllers, services, modules, DTOs, entities, filters, interceptors, decorators, constants, interfaces, and utility functions.

This project serves as a strong foundation for building scalable e-commerce or inventory management systems.

---

# ✨ Features

## Core Features

* Generic reusable CRUD service
* RESTful API architecture
* Modular NestJS architecture
* MySQL integration with TypeORM
* Generic BaseService implementation
* Complete CRUD operations
* Soft Delete & Restore functionality
* Pagination
* Keyword Search
* Dynamic Sorting
* Entity Relationships
* DTO Validation
* Global Validation Pipe
* Built-in ParseIntPipe
* Global Exception Filter
* Global Response Interceptor
* Standardized API responses
* Environment-based configuration
* Clean folder structure
* Reusable business logic
* Type-safe implementation using TypeScript

---

# 🛠 Tech Stack

## Backend

* NestJS
* TypeScript
* Express
* TypeORM
* MySQL

## Validation

* class-validator
* class-transformer

## Configuration

* @nestjs/config
* dotenv

---

# 📁 Project Structure

```text
src
│
├── common
│   ├── base
│   │   ├── base.entity.ts
│   │   └── base.service.ts
│   │
│   ├── constants
│   ├── decorators
│   ├── filters
│   ├── interceptors
│   ├── interfaces
│   └── utils
│
├── config
│
├── database
│   └── migrations
│
├── modules
│   ├── users
│   ├── categories
│   └── products
│
├── app.module.ts
└── main.ts
```

---

# 🏗 Architecture

The application follows NestJS's modular architecture.

Each feature module contains:

* Controller
* Service
* Entity
* DTOs

The application also includes reusable common components:

* BaseService
* Exception Filter
* Response Interceptor
* Validation Pipes
* Decorators
* Constants
* Interfaces
* Utility Functions

---

# 📦 Modules

## Users Module

Responsible for user management.

Operations:

* Create User
* Get All Users
* Get User By Id
* Update User
* Delete User
* Soft Delete User
* Restore User

---

## Categories Module

Responsible for managing product categories.

Operations:

* Create Category
* Get All Categories
* Get Category By Id
* Update Category
* Delete Category
* Soft Delete Category
* Restore Category

---

## Products Module

Responsible for product management.

Operations:

* Create Product
* Get All Products
* Get Product By Id
* Update Product
* Delete Product
* Soft Delete Product
* Restore Product
* Search Products
* Get Products By User
* Get Products By Category
* Paginated Product Listing

---

# 🗄 Database

The project uses **MySQL** with **TypeORM**.

### Entities

* User
* Product
* Category

### Relationships

* One User → Many Products
* One Category → Many Products
* Many Products → One User
* Many Products → One Category

---

# 🚀 API Features

## CRUD Operations

Every module supports:

* Create
* Read
* Update
* Delete

---

## Soft Delete

Records are soft deleted instead of permanently removed.

Example:

```http
DELETE /api/products/5/soft
```

---

## Restore

Restore previously deleted records.

```http
PATCH /api/products/5/restore
```

---

## Pagination

Supports efficient server-side pagination.

Example:

```http
GET /api/products?page=1&limit=10
```

---

## Search

Supports keyword-based searching.

Example:

```http
GET /api/products/search?keyword=laptop
```

---

## Sorting

Supports sorting results.

Example:

```http
GET /api/products?page=1&limit=10&sortBy=name&sortOrder=ASC
```

---

# ✅ Validation & Pipes

The application validates incoming requests before they reach the service layer.

### Global ValidationPipe

Configured globally with:

* `whitelist: true`
* `transform: true`
* `forbidNonWhitelisted: true`

This ensures:

* Unknown properties are rejected.
* Incoming data is automatically transformed.
* DTO validation rules are enforced.

### ParseIntPipe

Route parameters are validated using NestJS's built-in `ParseIntPipe`.

Example:

```http
GET /api/products/1
```

Invalid requests such as:

```http
GET /api/products/abc
```

automatically return a **400 Bad Request** response.

---

# ⚠ Global Exception Filter

The application implements a centralized exception filter to provide consistent API error responses.

Handled exceptions include:

* Validation Errors
* Not Found Exceptions
* Conflict Exceptions
* Database Exceptions
* Duplicate Records
* Foreign Key Constraint Violations
* Internal Server Errors

Example response:

```json
{
  "success": false,
  "message": "Resource with id 10 not found",
  "errors": null,
  "path": "/api/products/10",
  "timestamp": "2026-07-29T18:30:12.341Z"
}
```

---

# 🔄 Global Response Interceptor

All successful responses follow a consistent format.

Example:

```json
{
  "success": true,
  "message": "Product created successfully.",
  "data": {},
  "timestamp": "2026-07-29T18:30:12.341Z"
}
```

---

# ⚙ Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password

DB_NAME=nest_crud_db

DB_SYNCHRONIZE=true
DB_LOGGING=false
```

---

# 📥 Installation

Clone the repository.

```bash
git clone https://github.com/your-username/nest-crud-api.git
```

Navigate to the project.

```bash
cd nest-crud-api
```

Install dependencies.

```bash
npm install
```

---

# ▶ Running the Application

Development

```bash
npm run start:dev
```

Build

```bash
npm run build
```

Production

```bash
npm run start:prod
```

---

# 🌐 API Base URL

```text
http://localhost:3000/api
```

---

# 📌 Sample Endpoints

| Method | Endpoint                              | Description        |
| ------ | ------------------------------------- | ------------------ |
| GET    | `/api/users`                          | Get all users      |
| GET    | `/api/users/:id`                      | Get user by ID     |
| POST   | `/api/users`                          | Create user        |
| PUT    | `/api/users/:id`                      | Update user        |
| DELETE | `/api/users/:id`                      | Delete user        |
| DELETE | `/api/users/:id/soft`                 | Soft delete user   |
| PATCH  | `/api/users/:id/restore`              | Restore user       |
| GET    | `/api/products/search?keyword=laptop` | Search products    |
| GET    | `/api/products?page=1&limit=10`       | Paginated products |

---

# 🎯 Learning Outcomes

This project demonstrates practical knowledge of:

* NestJS Framework
* Dependency Injection
* Modular Architecture
* Generic Service Design
* TypeORM
* MySQL Integration
* DTO Validation
* Validation Pipes
* Exception Filters
* Response Interceptors
* RESTful API Design
* Generic CRUD Implementation
* Entity Relationships
* Pagination
* Searching
* Sorting
* Soft Delete & Restore
* Clean Code Principles
* Reusable Backend Components

---

# 🚀 Future Improvements

Potential enhancements include:

* JWT Authentication
* Role-Based Authorization (RBAC)
* Swagger API Documentation
* Docker Support
* Unit Testing
* Integration Testing
* Redis Caching
* File Uploads
* Logging with Winston/Pino
* Rate Limiting
* CI/CD Pipeline

---

# 📄 License

This project is created for educational, learning, and portfolio purposes.

---

# 👩‍💻 Author

**Summeya Tahir**

Backend Developer | Computer Science Student

Built with ❤️ using **NestJS**, **TypeScript**, **TypeORM**, and **MySQL**.