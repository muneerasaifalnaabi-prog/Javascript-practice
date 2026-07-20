// console.log("1. First");
// console.log("3. Third");

// setTimeout(() => {
//   console.log("2. Second");
// }, 0);

 fetch("http://universities.hipolabs.com/search?name=middle")
 .then(response=>response.json())
 .then(data =>{console.log(data);})
 .catch(error=>{console.log("this is error"+error);});

 console.log("After fetch");

//kind of promise 
 async function loadUniversity(){
   const response =await fetch("http://universities.hipolabs.com/search?name=middle")
   const data = await response.json();
 }

