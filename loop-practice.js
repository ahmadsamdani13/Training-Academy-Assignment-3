
//                                           Training Academy - Loop Practice

const courseNames = [
    "Python Programming",
    "Web Development",
    "Graphic Designing",
    "Digital Marketing",
    "SEO Training"
];

//                                           FOR LOOP
console.log("FOR LOOP");

for (let i = 0; i < courseNames.length; i++) {
    console.log(courseNames[i]);
}

//                                           WHILE LOOP
console.log("WHILE LOOP");

let count = 0;

while (count < courseNames.length) {
    console.log(courseNames[count]);
    count++;
}

//                                           DO-WHILE LOOP
console.log("DO-WHILE LOOP");

let number = 0;

do {
    console.log("Course number: " + (number + 1));
    number++;
} while (number < courseNames.length);

console.log("Loop practice completed.");
