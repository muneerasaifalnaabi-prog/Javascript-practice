console.log("app.js is running");

const students = [
  { name: "muneera", score: 99 },
  { name: "muneera", score: 99 },
  { name: "muneera", score: 99 },
  { name: "muneera", score: 99 },
  { name: "muneera", score: 99 },
];

 const list = document.getElementById("university-list");

// for (const s of students) {
//   const li = document.createElement("li");
//   li.textContent = `
//     ${s.name} - ${s.score}
//     `;
//   list.appendChild(li);
// }

async function loadUniversities() {
  const response = await fetch( "http://universities.hipolabs.com/search?name=middle");

  const universities = await response.json();
  for (const s of universities) {
    const li = document.createElement("li");
    li.textContent = `
      ${s.name} - ${s.country}
    `;
    list.appendChild(li);
  }
}

loadUniversities();