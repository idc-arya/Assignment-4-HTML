let pupils = [
  { id: 1, name: "Rahul", age: 20, marks: 85, course: "JavaScript" },
  { id: 2, name: "Priya", age: 21, marks: 72, course: "Python" },
  { id: 3, name: "Amit", age: 19, marks: 91, course: "Java" },
  { id: 4, name: "Sneha", age: 22, marks: 65, course: "JavaScript" },
  { id: 5, name: "Rohan", age: 20, marks: 45, course: "Python" }
];

console.log("Step 1 - All students list:", pupils);
console.log("Step 2 - Total students count:", pupils.length);

pupils.push({ id: 6, name: "Neha", age: 20, marks: 78, course: "JavaScript" });
console.log("Step 3 - After adding student at end:", pupils);

pupils.unshift({ id: 7, name: "Karan", age: 19, marks: 88, course: "Python" });
console.log("Step 4 - After adding student at start:", pupils);

let firstStudent = pupils.shift();
console.log("Step 5 - Removed first student:", firstStudent);
console.log("Step 5 - Remaining students:", pupils);

let lastStudent = pupils.pop();
console.log("Step 6 - Removed last student:", lastStudent);
console.log("Step 6 - Remaining students:", pupils);

let posOfRahul = pupils.findIndex(s => s.name === "Rahul");
console.log("Step 7 - Index of Rahul:", posOfRahul);

let hasAmit = pupils.some(s => s.name === "Amit");
console.log("Step 8 - Does Amit exist:", hasAmit);

let allNames = pupils.map(s => s.name);
console.log("Step 9 - List of student names:", allNames);

let graceMarks = pupils.map(s => ({ ...s, marks: s.marks + 5 }));
console.log("Step 10 - Marks after 5 grace marks:", graceMarks);

let upperNames = pupils.map(s => s.name.toUpperCase());
console.log("Step 11 - Student names in uppercase:", upperNames);

let scorersAbove80 = pupils.filter(s => s.marks > 80);
console.log("Step 12 - Students with marks > 80:", scorersAbove80);

let failedPupils = pupils.filter(s => s.marks < 50);
console.log("Step 13 - Students scoring below 50:", failedPupils);

let jsStudents = pupils.filter(s => s.course === "JavaScript");
console.log("Step 14 - Enrolled in JavaScript course:", jsStudents);

let firstAbove90 = pupils.find(s => s.marks > 90);
console.log("Step 15 - First student scoring > 90:", firstAbove90);

let pupilWithId3 = pupils.find(s => s.id === 3);
console.log("Step 16 - Student with ID 3:", pupilWithId3);

let totalScore = pupils.reduce((sum, s) => sum + s.marks, 0);
console.log("Step 17 - Total marks:", totalScore);

let avgMarks = totalScore / pupils.length;
console.log("Step 18 - Average marks:", avgMarks);

let highestScore = pupils.reduce((max, s) => s.marks > max ? s.marks : max, pupils[0].marks);
console.log("Step 19 - Highest marks scored:", highestScore);

let lowestScore = pupils.reduce((min, s) => s.marks < min ? s.marks : min, pupils[0].marks);
console.log("Step 20 - Lowest marks scored:", lowestScore);

let anyAbove90 = pupils.some(s => s.marks > 90);
console.log("Step 21 - Any student with marks > 90:", anyAbove90);

let allPassed = pupils.every(s => s.marks >= 35);
console.log("Step 22 - Did everyone score 35 or more:", allPassed);

let ascMarks = [...pupils].sort((a, b) => a.marks - b.marks);
console.log("Step 23 - Students sorted by marks (Ascending):", ascMarks);

let descMarks = [...pupils].sort((a, b) => b.marks - a.marks);
console.log("Step 24 - Students sorted by marks (Descending):", descMarks);

let namesAZ = [...pupils].sort((a, b) => a.name.localeCompare(b.name));
console.log("Step 25 - Students sorted by name (A to Z):", namesAZ);

let firstThree = pupils.slice(0, 3);
console.log("Step 26 - First three students:", firstThree);

let middleIndex = Math.floor(pupils.length / 2);
let middleRemoved = pupils.splice(middleIndex, 1);
console.log("Step 27 - Student removed from middle:", middleRemoved);
console.log("Step 27 - Remaining list:", pupils);

pupils.splice(1, 0, { id: 8, name: "Isha", age: 20, marks: 80, course: "Java" });
console.log("Step 28 - After adding student at position 2:", pupils);

let topStudent = pupils.reduce((best, s) => s.marks > best.marks ? s : best, pupils[0]);
console.log("Step 29 - Topper student details:", topStudent);

let meanAge = pupils.reduce((acc, s) => acc + s.age, 0) / pupils.length;
console.log("Step 30 - Average age of students:", meanAge);

let countByCourse = pupils.reduce((obj, s) => {
  obj[s.course] = (obj[s.course] || 0) + 1;
  return obj;
}, {});
console.log("Step 31 - Student count by course:", countByCourse);

let currentAverage = pupils.reduce((sum, s) => sum + s.marks, 0) / pupils.length;
let aboveAvgStudents = pupils.filter(s => s.marks > currentAverage).map(s => s.name);
console.log("Step 32 - Names of students above average:", aboveAvgStudents);

let nameAndCourseList = pupils.map(s => ({ name: s.name, course: s.course }));
console.log("Step 33 - Students with name and course:", nameAndCourseList);

let reversedOrder = [...pupils].reverse();
console.log("Step 34 - Reversed students list:", reversedOrder);

let commaNames = pupils.map(s => s.name).join(", ");
console.log("Step 35 - All student names separated by comma:", commaNames);

let courseCategories = [...new Set(pupils.map(s => s.course))];
console.log("Step 36 - Unique course list:", courseCategories);

let namesWithR = pupils.filter(s => s.name.startsWith("R"));
console.log("Step 37 - Students whose names start with R:", namesWithR);

let studentSummary = {
  totalCount: pupils.length,
  passCount: pupils.filter(s => s.marks >= 35).length,
  failCount: pupils.filter(s => s.marks < 35).length,
  topMark: pupils.reduce((max, s) => s.marks > max ? s.marks : max, pupils[0].marks),
  bottomMark: pupils.reduce((min, s) => s.marks < min ? s.marks : min, pupils[0].marks),
  classAverage: pupils.reduce((sum, s) => sum + s.marks, 0) / pupils.length,
  topper: topStudent.name
};
console.log("Step 38 - Final Summary Report:", studentSummary);
