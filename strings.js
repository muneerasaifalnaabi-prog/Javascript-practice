const name = "muneera";
const score =99;

//old way refrense value 
//console.log("student : " + name  +" Score :"+ score+ " Points .");

//New Way injection value 
console.log(`student  ${name} Score ${score+1}  Points .`);
 const report =`
 name : ${name}
 Score :${score} 
 pass : ${score > 50}
 `;
 console.log(report);