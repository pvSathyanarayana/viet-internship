


let marks: number[] = [85, 90, 78, 95, 88];

let subjects: string[] = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript"
];

console.log("Student Marks:", marks);
console.log("Subjects:", subjects);

// Calculate total marks
let total: number = 0;

for (let mark of marks) {
    total = total + mark;
}

console.log("Total Marks:", total);
console.log("Average Marks:", total / marks.length);