//objects

// const students = {
//   name: "muneera",
//   score: 99,
//   cohort: "Code Champs",
//   passed: true,
// };
// console.log(students.name);
// console.log(students["name"]);
// console.log(students.email);
// students.name ="Ishaq";
// students.score=99;
// students.email="ishaq@gmail.com";

// console.log(students);

const students = [
  {
    name: "muneera",
    score: 99,
    cohort: "Code Champs",
    passed: true,
  },
  {
    name: "Sara",
    score: 95,
    cohort: "Code Champs",
    passed: true,
  },
  {
    name: "Alaa",
    score: 96,
    cohort: "Code Champs",
    passed: true,
  },
  {
    name: "Mawadda",
    score: 99,
    cohort: "Code Champs",
    passed: true,
  },
  {
    name: "Arwa",
    score: 99,
    cohort: "Code Champs",
    passed: true,
  },
];

console.log(students[0].name);
//using for loop
for (const student of students) {
  console.log(student.name);
}
const names = students.map((s) => s.name);
console.log(names);

const student = {
  name: "Ishaq",
  score: 99,
  cohort: "Code Champs",
};
//destruption
//const name1=student.name;

const { name, score } = student;

console.log(`${name} : ${score}`);

// student.score=92;

console.log(student);

const updatedStudent ={
    ...student,score:92
}
console.log(updatedStudent);

const a =[1,2,3];
const b =[...a,4];
console.log(b);

function describe({name,score}){
  return `${name} score ${score}`;
}

console.log(describe(student));

