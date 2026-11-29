# TypeScript Learning (3-Day Path for JavaScript Developers)

This repo is a compact, practical TypeScript starter for people who already know JavaScript.

## How to use this guide

Follow one day at a time. Copy the examples into a `.ts` file and run them with:

```bash
npx ts-node your-file.ts
```

or compile then run:

```bash
npx tsc your-file.ts && node your-file.js
```

---

## Day 1: TypeScript basics that replace common JS mistakes

### 1) Type annotations and inference

TypeScript can infer types, but explicit types help in APIs and shared code.

```ts
let count = 0; // inferred as number
const appName: string = "task-tracker";

function add(a: number, b: number): number {
  return a + b;
}
```

### 2) Union types + narrowing

Use unions when a value can be more than one type, then narrow before using it.

```ts
function formatId(id: string | number): string {
  if (typeof id === "number") {
    return `#${id.toString().padStart(4, "0")}`;
  }
  return id.trim().toUpperCase();
}
```

### 3) Arrays, objects, and optional properties

```ts
type User = {
  id: number;
  name: string;
  email?: string; // optional
};

const users: User[] = [
  { id: 1, name: "Asha" },
  { id: 2, name: "Dev", email: "dev@example.com" },
];
```

---

## Day 2: Reusable models with interfaces, types, and functions

### 1) Interface for object contracts

```ts
interface Product {
  sku: string;
  title: string;
  price: number;
  inStock: boolean;
}

const keyboard: Product = {
  sku: "KB-101",
  title: "Mechanical Keyboard",
  price: 89,
  inStock: true,
};
```

### 2) Type aliases for composition

```ts
type ApiSuccess<T> = { ok: true; data: T };
type ApiError = { ok: false; error: string };
type ApiResponse<T> = ApiSuccess<T> | ApiError;

function unwrap<T>(response: ApiResponse<T>): T {
  if (!response.ok) {
    throw new Error(response.error);
  }
  return response.data;
}
```

### 3) Generics for reusable helpers

```ts
function pickFirst<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNumber = pickFirst([10, 20, 30]); // number | undefined
const firstName = pickFirst(["Mina", "Rafi"]); // string | undefined
```

---

## Day 3: Real-world TypeScript patterns

### 1) Classes with access modifiers

```ts
class BankAccount {
  private balance: number;

  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}
```

### 2) Discriminated unions (safe state handling)

```ts
type LoadingState = { status: "loading" };
type SuccessState = { status: "success"; data: string[] };
type ErrorState = { status: "error"; message: string };
type FetchState = LoadingState | SuccessState | ErrorState;

function render(state: FetchState): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return `Items: ${state.data.join(", ")}`;
    case "error":
      return `Error: ${state.message}`;
  }
}
```

### 3) Utility types (`Partial`, `Pick`, `Readonly`)

```ts
type Todo = {
  id: number;
  title: string;
  done: boolean;
};

type TodoUpdate = Partial<Todo>;
type TodoPreview = Pick<Todo, "id" | "title">;
type ImmutableTodo = Readonly<Todo>;

const update: TodoUpdate = { done: true };
const preview: TodoPreview = { id: 1, title: "Learn TypeScript" };
const fixed: ImmutableTodo = { id: 1, title: "Locked", done: false };
```

---

## Quick next step after Day 3

Create a small JavaScript project you already know (todo app, CLI, API utility), migrate one module at a time to `.ts`, and let TypeScript show type errors as your refactoring checklist.