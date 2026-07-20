//Oject
const students = [
  { name: "muneera", score: 95 },
  { name: "Sara", score: 94 },
  { name: "Alaa", score: 40 },
];
//print all element in this array
// console.log(students);

// //print the name
// for (const s of students) {
//   console.log(s.name);
// }
//saves the names  as a varibale
// const names = students.map((s) => s.name);
// console.log(names);
// //saves the score  as a varibale
// const scores = students.map((s) => s.score);
// console.log(scores);

//print the names that score above 50
// for (const sc of students) {
//   if (sc.score > 50) {
//     console.log(`Student names above 50 is ${sc.name}`);
//   }
// }

//print the names that score above 50 using filter
//const passed = students.filter((s) => s.score >= 50);
//console.log(passed);

//loop to searching the name
// for(const s of students){
//     if(s.name==='muneera'){
//         console.log(s);
//         break;
//     }
//      console.log(s);
// }

//using find method to find the name
// const muneera =students.find(s=>s.name==="muneera");
//  console.log(muneera);


 //normal function //map print names
//Print all names
// function getNames(students) {
//   for (const s of students) {
//     console.log(s.name);
//   }
// }

// getNames(students);

// //Find student by name
// function getStudentByName(students) {
//   for (const s of students) {
//     if (s.name === "muneera") {
//       console.log("Name:", s.name);
//       console.log("Score:", s.score);
//     }
//   }
// }

// getStudentByName(students);

// //Print students with score above 50
// function getPassedStudents(students) {
//   for (const s of students) {
//     if (s.score > 50) {
//       console.log(s.name);
//     }
//   }
// }

// getPassedStudents(students);


//reduce
const total = students.reduce((sum, s) => sum + s.score, 0);
console.log(total);
//get object address ,initaliz
const totaltest = students.reduce((sum, s) => sum + s.score);
console.log(totaltest);



