# TypeScript + Express REST API Mastery (3-Day Plan for Java/JavaScript Developers)

This guide is for developers who already write Java or JavaScript and want to build **professional, interview-ready REST APIs** using **TypeScript + Express**.

You will learn:
- industry-standard TypeScript patterns for backend systems
- clean project structure and naming conventions
- production-minded REST API implementation
- advanced coding-challenge style problem solving in TypeScript

## Run TypeScript examples

```bash
npx ts-node your-file.ts
```

or:

```bash
npx tsc your-file.ts && node your-file.js
```

---

## Day 1 - Core TypeScript for backend engineering

### 1) Turn on strict mode thinking

Use strict TypeScript settings from day one:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true
  }
}
```

### 2) Model contracts with interfaces, types, DTOs

```ts
export interface Customer {
  id: string;
  fullName: string;
  age: number;
  email: string;
  createdAt: Date;
}

export type CreateCustomerRequestDto = {
  fullName: string;
  age: number;
  email: string;
};

export type CustomerResponseDto = {
  id: string;
  fullName: string;
  age: number;
  email: string;
};
```

### 3) Use utility types and generics correctly

```ts
type UpdateCustomerRequestDto = Partial<CreateCustomerRequestDto>;
type CustomerListItemDto = Pick<CustomerResponseDto, "id" | "fullName" | "age">;

type ApiSuccess<T> = { success: true; data: T };
type ApiFailure = { success: false; error: { code: string; message: string } };
type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

function ok<T>(data: T): ApiSuccess<T> {
  return { success: true, data };
}
```

---

## Day 2 - Build REST APIs with industry naming and layering

### Recommended project structure

```text
src/
  app.ts
  server.ts
  modules/
    customers/
      customers.routes.ts
      customers.controller.ts
      customers.service.ts
      customers.repository.ts
      customers.types.ts
      customers.validators.ts
  common/
    errors/
      app-error.ts
      not-found-error.ts
      validation-error.ts
    middleware/
      error-handler.middleware.ts
      request-id.middleware.ts
    types/
      express.d.ts
```

### Naming conventions (professional baseline)

| Layer | Naming convention | Example |
|---|---|---|
| Route path | plural resources, lowercase kebab, versioned | `/api/v1/customers` |
| Route file | `<resource>.routes.ts` | `customers.routes.ts` |
| Controller | singular resource + `Controller` | `CustomerController` |
| Service | singular resource + `Service` | `CustomerService` |
| Repository | singular resource + `Repository` | `CustomerRepository` |
| DTO type | action + resource + `RequestDto`/`ResponseDto` | `CreateCustomerRequestDto` |
| Validator | `<resource>.validators.ts` or schema name + `Schema` | `createCustomerSchema` |
| Error classes | domain meaning + `Error` | `ValidationError`, `NotFoundError` |

### Controller + service + repository example

```ts
import { Request, Response, NextFunction } from "express";

type CreateCustomerRequestDto = {
  fullName: string;
  age: number;
  email: string;
};

type CustomerResponseDto = {
  id: string;
  fullName: string;
  age: number;
  email: string;
};

class CustomerRepository {
  private readonly customers: CustomerResponseDto[] = [];

  async create(dto: CreateCustomerRequestDto): Promise<CustomerResponseDto> {
    const newCustomer: CustomerResponseDto = {
      id: `cust_${this.customers.length + 1}`,
      fullName: dto.fullName,
      age: dto.age,
      email: dto.email
    };
    this.customers.push(newCustomer);
    return newCustomer;
  }

  async findAll(): Promise<CustomerResponseDto[]> {
    return this.customers;
  }
}

class CustomerService {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async createCustomer(dto: CreateCustomerRequestDto): Promise<CustomerResponseDto> {
    return this.customerRepository.create(dto);
  }

  async listCustomers(): Promise<CustomerResponseDto[]> {
    return this.customerRepository.findAll();
  }
}

class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  create = async (
    req: Request<{}, CustomerResponseDto, CreateCustomerRequestDto>,
    res: Response<CustomerResponseDto>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const created = await this.customerService.createCustomer(req.body);
      res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  };

  list = async (
    _req: Request,
    res: Response<CustomerResponseDto[]>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const customers = await this.customerService.listCustomers();
      res.status(200).json(customers);
    } catch (error) {
      next(error);
    }
  };
}
```

### Typed error handling middleware

```ts
import { NextFunction, Request, Response } from "express";

class AppError extends Error {
  constructor(
    public readonly code: string,
    public readonly statusCode: number,
    message: string
  ) {
    super(message);
  }
}

class ValidationError extends AppError {
  constructor(message: string) {
    super("VALIDATION_ERROR", 400, message);
  }
}

function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: { code: err.code, message: err.message }
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: { code: "INTERNAL_SERVER_ERROR", message: "Unexpected server error" }
  });
}
```

---

## Day 3 - Interview-level backend TypeScript + coding challenge

### 1) Middleware typing for authenticated requests

```ts
import { NextFunction, Request, Response } from "express";

type AuthenticatedUser = {
  userId: string;
  roles: string[];
};

type AuthenticatedRequest = Request & {
  user?: AuthenticatedUser;
};

function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.header("authorization");
  if (!authHeader) {
    res.status(401).json({ success: false, error: { code: "UNAUTHORIZED", message: "Missing token" } });
    return;
  }

  req.user = { userId: "u_123", roles: ["customer:read"] };
  next();
}
```

### 2) Advanced coding challenge example (sorting customers)

**Problem:** sort customers by age ascending; if age is equal, sort by name alphabetically.

```ts
type Customer = {
  id: string;
  name: string;
  age: number;
};

function sortCustomers(customers: Customer[]): Customer[] {
  return [...customers].sort((left, right) => {
    if (left.age !== right.age) {
      return left.age - right.age;
    }
    return left.name.localeCompare(right.name);
  });
}

const customers: Customer[] = [
  { id: "c3", name: "Rahul", age: 30 },
  { id: "c1", name: "Anita", age: 25 },
  { id: "c2", name: "Zara", age: 25 },
  { id: "c4", name: "Brian", age: 30 }
];

console.log(sortCustomers(customers));
```

Why this is interview-ready:
- no mutation of original input (`[...customers]`)
- clear comparator with deterministic tie-breaker
- uses `localeCompare` for correct alphabetical ordering

### 3) What interviewers expect for TypeScript + Express roles

1. Strict typing end-to-end (request, response, DTO, service returns, repository contracts).
2. Clear architecture boundaries (controller vs service vs repository responsibilities).
3. Consistent naming and error strategy (typed domain errors + central error middleware).
4. Practical problem solving with clean, readable, testable TypeScript.

---

## Professional implementation checklist

- Use `strict` TypeScript settings and avoid `any`.
- Validate input DTOs (Zod/Joi/class-validator) before service layer.
- Keep business logic in services, not controllers.
- Keep data access isolated in repositories.
- Use versioned REST routes (`/api/v1/...`).
- Return consistent API error shape across all endpoints.