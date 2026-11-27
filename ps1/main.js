function sayHello() {
  console.log("Good morning students!");
}
sayHello();

function printCourse() {
  console.log("Learning JavaScript Basics");
}
for (let i = 0; i < 3; i++) {
  printCourse();
}

function welcomeUser(userName) {
  console.log("Hello, welcome " + userName);
}
welcomeUser("Aryan");
welcomeUser("Kavya");

function displayStudent(name, age) {
  console.log("Name of Student: " + name);
  console.log("Age of Student: " + age);
}
displayStudent("Aryan", 21);

function giveNumber() {
  return 100;
}
let myVal = giveNumber();
console.log("Given number:", myVal);

function findSum(x, y) {
  return x + y;
}
let sumResult = findSum(15, 25);
console.log("Calculated Sum:", sumResult);

function findProduct(x, y) {
  return x * y;
}
console.log("Multiplication:", findProduct(6, 7));

function fetchStudent(studentName) {
  return studentName;
}
let enrolledStudent = fetchStudent("Tanmay");
console.log("Enrolled Student:", enrolledStudent);

function printNotice() {
  console.log("Execution in progress");
}
function returnNotice() {
  return "Execution in progress";
}
let out1 = printNotice();
let out2 = returnNotice();
console.log("Return of printNotice:", out1);
console.log("Return of returnNotice:", out2);

function verifyVoting(age) {
  if (age >= 18) {
    return "Eligible to Vote";
  } else {
    return "Not Eligible to Vote";
  }
}
console.log("Voting status for age 22:", verifyVoting(22));
console.log("Voting status for age 16:", verifyVoting(16));

let greetArrow = () => {
  console.log("Greetings from arrow function");
};
greetArrow();

let findDifference = (p, q) => {
  return p - q;
};
console.log("Subtraction result:", findDifference(45, 18));
