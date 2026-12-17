

function addNumbers(a: number, b: number): number {
    return a + b;
}

function greetStudent(name: string): string {
    return "Welcome to TypeScript, " + name;
}

function checkAge(age: number): boolean {
    return age >= 18;
}

console.log("Addition:", addNumbers(10, 20));
console.log(greetStudent("Sathya"));
console.log("Is Adult:", checkAge(19));