// function getGrade(score){
//     if(score>=90){
//        return"Grade A";
//     }
//      if(score<50){
//           return"Fail";
//     }

//        return"Pass";

// }
// const result =getGrade(95);
// console.log(result);


//  function getDouble(n){
//      return n*2
//  }
// const result =GetDouble(16);
//console.log(result(5));

//Arrow Function ..return statment 
//const result2 = (n) =>{return n*2;};

//Shorter alternative
//const rsult3 = (n)=>n*2;
//console.log(result(5));

// console.log(getDouble(4),result2(5),rsult3(6));



// function describe(name,score,cohort="Code Champs"){
//     return `${name} from ${cohort} score ${score} `;
// }

// console.log(describe("Muneera",99));
// console.log(describe("Muneera",99,"Code Legends"));
// console.log(describe("Muneera"));


const describe =(name,score,cohort="Code Champs") =>`${name} from ${cohort} score ${score} `;

console.log(describe("Muneera",99));
console.log(describe("Muneera",99,"Code Legends"));
console.log(describe("Muneera"));
