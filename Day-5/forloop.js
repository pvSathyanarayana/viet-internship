

let marks = [82, 90, 35, 66, 33, 20];

let total = 0;
let passed = 0;
let failed = 0;

for (let i = 0; i < marks.length; i++) {

    total = total + marks[i];

    if (marks[i] >= 40) {
        passed++;
    } else {
        failed++;
    }
}

let average = total / marks.length;

console.log("Total Marks:", total);
console.log("Average :", average);
console.log("Passed :", passed);
console.log("Failed :", failed);