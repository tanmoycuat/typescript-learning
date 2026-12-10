# 7-Day TypeScript Learning Guide to Read, Understand, and Write TypeScript

This guide is for JavaScript developers who want to learn TypeScript in a practical and interview-ready way.

Each day includes:
- concept explanation
- small code examples
- one practice task

Run examples with:

```bash
npx ts-node your-file.ts
```

or:

```bash
npx tsc your-file.ts && node your-file.js
```

---

## Day 1 - TypeScript basics: types, annotations, and inference

### Concept

TypeScript adds static types to JavaScript.  
You can write types explicitly, and TypeScript can also infer many types for you.

### Small examples

```ts
let age = 25; // inferred as number
const name: string = "Anita";

function add(a: number, b: number): number {
  return a + b;
}
```

```ts
const isActive: boolean = true;
const tags: string[] = ["ts", "js"];
```

### Practice task

Create a `createUser` function with typed parameters (`name`, `age`) and a typed return object.

---

## Day 2 - Object types, interfaces, and optional properties

### Concept

Use `interface` or `type` to define object shapes.  
Optional properties (`?`) help when some fields may be missing.

### Small examples

```ts
interface User {
  id: string;
  fullName: string;
  email?: string;
}

const user: User = {
  id: "u1",
  fullName: "Rahul Das"
};
```

```ts
type Product = {
  sku: string;
  title: string;
  price: number;
};
```

### Practice task

Define an `Order` interface with required fields (`id`, `amount`) and one optional field (`couponCode`).

---

## Day 3 - Union types and narrowing

### Concept

Union types let a variable hold more than one type.  
Narrowing is how you safely handle each type using checks like `typeof` or `in`.

### Small examples

```ts
function printId(id: string | number): string {
  if (typeof id === "number") {
    return `#${id}`;
  }
  return id.toUpperCase();
}
```

```ts
type Success = { ok: true; data: string };
type Failure = { ok: false; error: string };
type Result = Success | Failure;

function handleResult(result: Result): string {
  if (result.ok) return result.data;
  return result.error;
}
```

### Practice task

Create a function that accepts `string | string[]` and always returns a single comma-separated string.

---

## Day 4 - Generics and utility types

### Concept

Generics help you write reusable, type-safe functions and data structures.  
Utility types like `Partial`, `Pick`, and `Readonly` help you transform types quickly.

### Small examples

```ts
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNumber = firstItem([10, 20, 30]);
const firstName = firstItem(["Asha", "Nora"]);
```

```ts
type Customer = {
  id: string;
  name: string;
  age: number;
  email: string;
};

type CustomerUpdate = Partial<Customer>;
type CustomerPreview = Pick<Customer, "id" | "name">;
type LockedCustomer = Readonly<Customer>;
```

### Practice task

Write a generic function `wrapInArray<T>(value: T): T[]` and test it with both numbers and objects.

---

## Day 5 - Async TypeScript and typed API responses

### Concept

Use `Promise<T>` to type async functions.  
When consuming APIs, keep response types explicit and validate unknown data when possible.

### Small examples

```ts
type PostDto = {
  id: number;
  title: string;
  body: string;
};

async function fetchPost(postId: number): Promise<PostDto> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return (await response.json()) as PostDto;
}
```

```ts
function isPostDto(value: unknown): value is PostDto {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "number" &&
    typeof record.title === "string" &&
    typeof record.body === "string"
  );
}
```

### Practice task

Create an async function `fetchUsers(): Promise<User[]>` with a typed `User` interface and basic error handling.

---

## Day 6 - Clean coding style and naming conventions in TypeScript

### Concept

Clean TypeScript code is easy to read, test, and maintain.  
Use clear names, small functions, and consistent file/type naming.

### Small examples

```ts
// Good: clear names
function calculateTotalPrice(unitPrice: number, quantity: number): number {
  return unitPrice * quantity;
}
```

```ts
type CreateUserRequestDto = {
  fullName: string;
  age: number;
};

class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}
```

Simple naming guidance:
- files: `users.service.ts`, `users.repository.ts`, `users.types.ts`
- DTOs: `CreateUserRequestDto`, `UserResponseDto`
- errors: `ValidationError`, `NotFoundError`

### Practice task

Refactor one old JavaScript function to TypeScript with better names and explicit return types.

---

## Day 7 - Advanced practice and interview coding challenge

### Concept

Interview tasks usually test correctness, clean logic, and edge-case handling.  
Write code that is clear first, then optimize if needed.

### Small examples

Required challenge: sort customers by age ascending, then by name alphabetically.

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

Additional challenge example:

```ts
function topKOldest(customers: Customer[], k: number): Customer[] {
  if (k <= 0) return [];
  return [...customers]
    .sort((a, b) => b.age - a.age || a.name.localeCompare(b.name))
    .slice(0, k);
}
```

### Practice task

Implement and test `sortCustomers` with at least three test cases:
1. different ages
2. same age with different names
3. empty array

---

## Final note

After Day 7, build one small TypeScript project (for example: user manager, inventory tool, or simple API client) and apply all concepts from this guide in one codebase.
