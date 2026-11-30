# TypeScript + Express REST API Mastery (7-Day Professional Plan)

This guide is for Java/JavaScript developers who want to build **industry-standard REST APIs** in **TypeScript + Express**, prepare for interviews, and solve advanced coding challenges cleanly.

## Objective

By Day 7, you should be able to:
- design production-minded TypeScript + Express APIs
- apply strict typing across layers (routes, controllers, services, repositories, DTOs, middleware, errors)
- follow professional naming conventions and architecture standards
- solve interview-level TypeScript problems with readable and optimized solutions

## Run examples

```bash
npx ts-node your-file.ts
```

or:

```bash
npx tsc your-file.ts && node your-file.js
```

---

## Day 1 - TypeScript backend foundations

Focus:
- strict compiler setup
- core types and null safety
- type inference vs explicit annotations

Recommended `tsconfig` baseline:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

Example:

```ts
function calculateDiscount(price: number, percentage?: number): number {
  if (percentage === undefined) {
    return price;
  }
  return price - (price * percentage) / 100;
}
```

---

## Day 2 - Domain modeling, DTOs, and utility types

Focus:
- entity models vs DTOs
- request/response contracts
- `Partial`, `Pick`, `Omit`, `Readonly`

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

export type CustomerResponseDto = Pick<Customer, "id" | "fullName" | "age" | "email">;
export type UpdateCustomerRequestDto = Partial<Omit<CreateCustomerRequestDto, "email">>;
export type ImmutableCustomer = Readonly<Customer>;
```

---

## Day 3 - Express architecture and naming conventions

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
      validation-error.ts
      not-found-error.ts
    middleware/
      error-handler.middleware.ts
      request-context.middleware.ts
```

### Naming conventions (industry baseline)

| Area | Convention | Example |
|---|---|---|
| Route path | plural, lowercase, versioned | `/api/v1/customers` |
| Route file | `<resource>.routes.ts` | `customers.routes.ts` |
| Controller class | singular + `Controller` | `CustomerController` |
| Service class | singular + `Service` | `CustomerService` |
| Repository class | singular + `Repository` | `CustomerRepository` |
| DTO types | `ActionResourceRequestDto` / `ActionResourceResponseDto` | `CreateCustomerRequestDto` |
| Validator schema | `<action><resource>Schema` | `createCustomerSchema` |
| Error class | business meaning + `Error` | `ConflictError` |

---

## Day 4 - Professional REST endpoint implementation

Focus:
- typed request/response signatures
- controller-service-repository layering
- consistent API response contract

```ts
import { NextFunction, Request, Response } from "express";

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

type ApiSuccess<T> = { success: true; data: T };

class CustomerRepository {
  private readonly customers: CustomerResponseDto[] = [];

  async create(dto: CreateCustomerRequestDto): Promise<CustomerResponseDto> {
    const customer: CustomerResponseDto = {
      id: `cust_${this.customers.length + 1}`,
      fullName: dto.fullName,
      age: dto.age,
      email: dto.email
    };
    this.customers.push(customer);
    return customer;
  }
}

class CustomerService {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async createCustomer(dto: CreateCustomerRequestDto): Promise<CustomerResponseDto> {
    return this.customerRepository.create(dto);
  }
}

class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  create = async (
    req: Request<{}, ApiSuccess<CustomerResponseDto>, CreateCustomerRequestDto>,
    res: Response<ApiSuccess<CustomerResponseDto>>,
    next: NextFunction
  ): Promise<void> => {
    try {
      const customer = await this.customerService.createCustomer(req.body);
      res.status(201).json({ success: true, data: customer });
    } catch (error) {
      next(error);
    }
  };
}
```

---

## Day 5 - Validation, typed middleware, and error handling

Focus:
- DTO validation before service layer
- request enrichment via middleware
- centralized typed error responses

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

type AuthenticatedUser = { userId: string; roles: string[] };
type AuthenticatedRequest = Request & { user?: AuthenticatedUser };

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const token = req.header("authorization");
  if (!token) {
    res.status(401).json({
      success: false,
      error: { code: "UNAUTHORIZED", message: "Missing authorization token" }
    });
    return;
  }

  req.user = { userId: "u_101", roles: ["customer:read", "customer:write"] };
  next();
}

function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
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

## Day 6 - Interview-level TypeScript coding challenges

### Challenge 1 (required): sort customers by age, then name

Problem:
- sort by age ascending
- if age is same, sort by name alphabetically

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
```

Why strong:
- does not mutate input
- deterministic tie-breaker
- readable comparator

### Challenge 2: group customers by age range

```ts
type AgeBand = "18-25" | "26-40" | "41+";
type GroupedCustomers = Record<AgeBand, Customer[]>;

function getAgeBand(age: number): AgeBand {
  if (age <= 25) return "18-25";
  if (age <= 40) return "26-40";
  return "41+";
}

function groupCustomersByAgeBand(customers: Customer[]): GroupedCustomers {
  const initial: GroupedCustomers = { "18-25": [], "26-40": [], "41+": [] };
  return customers.reduce((acc, customer) => {
    acc[getAgeBand(customer.age)].push(customer);
    return acc;
  }, initial);
}
```

### Challenge 3: top-k oldest customers

```ts
function topKOldest(customers: Customer[], k: number): Customer[] {
  if (k <= 0) return [];
  return [...customers]
    .sort((a, b) => b.age - a.age || a.name.localeCompare(b.name))
    .slice(0, k);
}
```

---

## Day 7 - Complete objective: production readiness and interview packaging

### Production checklist

- Use strict TypeScript and avoid `any`.
- Validate input DTOs (Zod/Joi/class-validator) before controllers/services.
- Keep controllers thin (transport only), services for business rules, repositories for persistence.
- Keep route names resource-based and versioned.
- Define consistent API success/error payload format.
- Implement centralized error middleware and business-specific error classes.
- Use request-scoped IDs and structured logs for observability.

### Interview checklist

1. Explain architecture choices with trade-offs.
2. Demonstrate typed request/response DTOs end-to-end.
3. Show validation + error strategy with clean status codes.
4. Solve coding challenges with clarity first, then optimization.
5. Discuss maintainability: naming, modularity, and testability.

### Final practice task

Build a `customers` module with:
- `POST /api/v1/customers`
- `GET /api/v1/customers`
- `PATCH /api/v1/customers/:customerId`
- validation schemas and typed DTOs
- service + repository layers
- centralized typed errors

If you can implement this cleanly and explain every layer, you are ready for professional TypeScript + Express API interviews.
