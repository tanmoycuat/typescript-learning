// Step 1: Add explicit types to these variables.
let studentName: string = "Tanmoy";
let age: number = 21;
let isBeginner: boolean = true;

// Step 2: Add parameter and return types.
function createIntro(name: string, currentAge: number): string {
  return `Hi, I am ${name} and I am ${currentAge} years old.`;
}

// Step 3: Create a typed return object.
function createUser(name: string, currentAge: number) {
  return {
    id: "u1",
    name,
    age: currentAge
  };
}

console.log(studentName, age, isBeginner);
console.log(createIntro("Tanmoy", 21));
console.log(createUser("Tanmoy", 21));

/*
Expected output (after you complete TODOs):
Tanmoy 21 true
Hi, I am Tanmoy and I am 21 years old.
{ id: 'u1', name: 'Tanmoy', age: 21 }
*/


interface User {
  id: string;
  name: string;
  age: number;
}

const user: User = { id: "u1", name: "Rahul", age: 25 };
const scores: number[] = [10, 20, 30];


console.log(user);
console.log(scores);


for (const score of scores) {
  console.log(score);
}

for (const score of scores) {
  if (score > 15) {
    console.log(score);
  }
}



async function getMessage(): Promise<string> {
  return "hello";
}