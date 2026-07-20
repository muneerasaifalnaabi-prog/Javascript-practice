let score = [50, 60, 90, 89, 70];
//check if this number in list or not
console.log(score.includes(70));
//the index of this element
console.log(score.indexOf(70));
//use some
const some = score.some((s) => s < 60);
console.log(some);
//use every
const every = score.every((s) => s > 50);
console.log(every);

//.sort()-> sort as string
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
//sorting desc order
console.log([...nums].sort((a, b) => b - a));

console.log(nums);

console.log(nums.slice(-4,-3));
console.log(nums.join("|"));

let name = "muneera";
let reverse = '';
for (let i = -1; i >= -name.length; i--) {
     reverse += name.at(i);
}
console.log(reverse);
