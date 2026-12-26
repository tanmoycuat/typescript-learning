# 7-Day TypeScript Learning Guide to Read, Understand, and Write TypeScript

This guide supports both:
- complete beginners (no JavaScript background)
- developers who already know JavaScript and want to move to TypeScript

It is practical, simple, and interview-ready.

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

For a dedicated starter workspace, use `practice-step-by-step\` in this repo.
For interview-focused mini programs, use `interview-samples\` in this repo.

---

## Start here if you do not know JavaScript yet

Before Day 1, learn these JavaScript basics first. Each one maps directly to a TypeScript concept.

### 1) Variables

```js
let age = 25;
const fullName = "Anita";
```

TypeScript mapping:

```ts
let age: number = 25;
const fullName: string = "Anita";
```

### 2) Functions

```js
function add(a, b) {
  return a + b;
}
```

TypeScript mapping:

```ts
function add(a: number, b: number): number {
  return a + b;
}
```

### 3) Objects and arrays

```js
const user = { id: "u1", name: "Rahul" };
const scores = [10, 20, 30];
```

TypeScript mapping:

```ts
interface User {
  id: string;
  name: string;
}

const user: User = { id: "u1", name: "Rahul" };
const scores: number[] = [10, 20, 30];
```

### 4) Loops and conditions

```js
for (const score of scores) {
  if (score > 15) {
    console.log(score);
  }
}
```

TypeScript mapping:

```ts
for (const score of scores) {
  if (score > 15) {
    console.log(score);
  }
}
```

### 5) Async basics (`Promise`, `async/await`)

```js
async function getMessage() {
  return "hello";
}
```

TypeScript mapping:

```ts
async function getMessage(): Promise<string> {
  return "hello";
}
```

### JavaScript prerequisite to TypeScript concept map

| JavaScript prerequisite | TypeScript concept you will use |
|---|---|
| Variables (`let`, `const`) | Primitive types (`string`, `number`, `boolean`) |
| Functions | Parameter and return types |
| Objects | Interfaces and type aliases |
| `if`, `typeof`, property checks | Type narrowing |
| Reusable helper functions | Generics (`<T>`) |
| `Promise`, `async/await` | Typed async functions (`Promise<T>`) |

If you are completely new, finish this section first, then continue with the 7-day guide.

---

## Day 1 - TypeScript basics: types, annotations, and inference

### Concept

Write explicit types for function inputs/outputs, and let TypeScript infer simple values when the intent is obvious.  
Start by typing variables, function parameters, and return values.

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

Define object shapes with `interface` or `type`, then enforce that shape when creating data.  
Use optional properties (`?`) only for fields that are truly optional.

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

Use union types when input can come in multiple forms.  
Narrow with checks like `typeof` or `in` before accessing type-specific properties.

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

Write generic helpers when the same logic must work across many types.  
Use utility types (`Partial`, `Pick`, `Readonly`) to create safe variations of existing models.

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

Type every async function as `Promise<T>` so callers know exactly what they receive.  
For API responses, define DTO types and validate unknown data before using it.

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

Keep functions short, names specific, and file/type naming consistent.  
Optimize for readability first so testing and maintenance stay simple.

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

In coding rounds, first produce correct and readable logic, then improve performance if needed.  
Always handle edge cases explicitly so your solution is predictable.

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

## How to start in VS Code

### Prerequisites

- Install Node.js LTS (includes npm).
- Confirm versions:

```bash
node -v
npm -v
```

### Recommended VS Code extensions

- TypeScript and JavaScript Language Features (built in)
- ESLint
- Prettier - Code formatter
- Error Lens (optional, for faster error visibility)

### Project setup commands

```bash
mkdir ts-learning-app
cd ts-learning-app
npm init -y
npm install --save-dev typescript ts-node @types/node nodemon
npx tsc --init
```

### Run files, watch mode, and debug basics

Run one TypeScript file:

```bash
npx ts-node src\index.ts
```

Compile and run JavaScript output:

```bash
npx tsc
node dist\index.js
```

Watch mode while coding:

```bash
npx tsc --watch
```

VS Code debug basics:
1. Open **Run and Debug**.
2. Create a `launch.json` with **Node.js** configuration.
3. Set breakpoints in `.ts` files.
4. Start debugger (F5) and inspect variables/call stack.

---

## How to package

### Build output with `tsc`

Use `tsconfig.json` output settings:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

Build command:

```bash
npx tsc
```

### Suggested `package.json` scripts

```json
{
  "scripts": {
    "dev": "nodemon --watch src --ext ts --exec ts-node src/index.ts",
    "build": "tsc -p tsconfig.json",
    "start": "node dist/index.js",
    "typecheck": "tsc --noEmit"
  }
}
```

### Packaging basics for Node + TypeScript

- Put source code in `src/`.
- Generate runtime files in `dist/` using `npm run build`.
- Keep only production dependencies in runtime install:

```bash
npm ci --omit=dev
```

Typical production flow:
1. Install dependencies.
2. Run `npm run build`.
3. Start with `npm run start`.

---

## How to deploy

### Practical deployment flow (Node/Express + TypeScript)

1. Set production environment variables.
2. Install dependencies.
3. Build TypeScript to `dist/`.
4. Start application from `dist/`.
5. Verify health endpoint and logs.

### Environment variables + production start

Example environment variables:

```bash
NODE_ENV=production
PORT=3000
DATABASE_URL=your_database_url
```

Production start command:

```bash
npm run build && npm run start
```

### Minimal deployment checklist

- Build succeeds (`npm run build`)
- App starts (`npm run start`)
- Health check responds (`GET /health`)
- Logs show startup + request/error visibility
- Secrets come from environment variables, not hardcoded values

---

## Mini hands-on project: Customer Score Tracker (complete solution)

### Problem statement

Build a small TypeScript CLI app that:
- stores customers with age and purchase amount
- calculates a score for each customer
- sorts customers by score (highest first)
- if scores are equal, sorts by name (A to Z)

This project gives you practical practice with types, interfaces, functions, arrays, sorting, and clean file structure.

### Expected features

1. Typed customer model.
2. Typed scoring function.
3. Sorted leaderboard output.
4. Simple terminal output with clear results.

### Step-by-step implementation

1. Create files:
   - `src\models.ts`
   - `src\score.ts`
   - `src\index.ts`
2. Define `Customer` and `ScoredCustomer` types in `models.ts`.
3. Implement score logic and sorting in `score.ts`.
4. Add sample data + output formatting in `index.ts`.
5. Run with `npx ts-node src\index.ts`.

### Complete solution code snippets

`src\models.ts`

```ts
export interface Customer {
  id: string;
  name: string;
  age: number;
  purchaseAmount: number;
}

export interface ScoredCustomer extends Customer {
  score: number;
}
```

`src\score.ts`

```ts
import { Customer, ScoredCustomer } from "./models";

export function calculateCustomerScore(customer: Customer): number {
  const ageScore = customer.age >= 30 ? 20 : 10;
  const purchaseScore = Math.floor(customer.purchaseAmount / 100);
  return ageScore + purchaseScore;
}

export function buildLeaderboard(customers: Customer[]): ScoredCustomer[] {
  return customers
    .map((customer) => ({
      ...customer,
      score: calculateCustomerScore(customer)
    }))
    .sort((left, right) => right.score - left.score || left.name.localeCompare(right.name));
}
```

`src\index.ts`

```ts
import { Customer } from "./models";
import { buildLeaderboard } from "./score";

const customers: Customer[] = [
  { id: "c1", name: "Nora", age: 29, purchaseAmount: 450 },
  { id: "c2", name: "Anita", age: 35, purchaseAmount: 300 },
  { id: "c3", name: "Brian", age: 35, purchaseAmount: 300 }
];

const leaderboard = buildLeaderboard(customers);

for (const [index, customer] of leaderboard.entries()) {
  console.log(
    `${index + 1}. ${customer.name} | age=${customer.age} | purchase=${customer.purchaseAmount} | score=${customer.score}`
  );
}
```

### Sample input/output

Sample input:

```ts
[
  { id: "c1", name: "Nora", age: 29, purchaseAmount: 450 },
  { id: "c2", name: "Anita", age: 35, purchaseAmount: 300 },
  { id: "c3", name: "Brian", age: 35, purchaseAmount: 300 }
]
```

Sample output:

```text
1. Anita | age=35 | purchase=300 | score=23
2. Brian | age=35 | purchase=300 | score=23
3. Nora | age=29 | purchase=450 | score=14
```

---

## Final note

After Day 7, build one small TypeScript project (for example: user manager, inventory tool, or simple API client) and apply all concepts from this guide in one codebase.
