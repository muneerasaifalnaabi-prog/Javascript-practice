// const getNames = () => ["Qais", "Ahmed", "Faisal"];
// const names = getNames();
// console.log(names);

let names = ["Qais", "Ahmed", "Faisal"];
console.log(names[0]);
console.log(names[1]);
console.log(names[2]);

names.push("Danial");
console.log(names[3]);
console.log(names.length);

names = ["walaa", "wejdan"];
console.log(names[0]);
console.log(names[1]);

//-----------loops --------//

for (let i = 0; i < names.length; i++) {
  console.log(`${i} : ${names[i]}`);
}

for(const name of names){
     console.log(`${name}`);
}







