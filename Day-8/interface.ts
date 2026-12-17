

interface detail {
    name: string;
    age: number;
    place: string;
    isCorrect: boolean;
}

let person: detail = {
    name: "Sathya",
    age: 19,
    place : "ongole",
    isCorrect : true
};

console.log(" Details:");
console.log("Name:", person.name);
console.log("Age:", person.age);
console.log("Course:", person.place);
console.log("Completed:", person.isCorrect);