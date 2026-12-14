

function calculateResult(name, marks) {

    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    let average = total / marks.length;

    let result;

    if (average >= 75) {
        result = "Distinction";
    } else if (average >= 50) {
        result = "Pass";
    } else {
        result = "Fail";
    }

    console.log("Student:", name);
    console.log("Total:", total);
    console.log("Average:", average);
    console.log("Result:", result);
}

calculateResult("hitesh", [85, 96, 78, 68, 92]);
calculateResult("kiran", [45, 55, 40, 67, 50]);
calculateResult("ram", [29, 33, 30, 40, 10]);