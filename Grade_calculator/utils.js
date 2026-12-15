const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" },
];
function calculateGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function filterStudents(students, minScore) {
  return students.filter((student) => student.score >= minScore);
}

function averageScore(students) {
  const total = students.reduce((sum, student) => sum + student.score, 0);
  return (total / students.length).toFixed(2);
}

function searchByName(students, query) {
  return students.filter((student) =>
    student.name.toLowerCase().includes(query.toLowerCase()),
  );
}

function getSummary(students) {
  const scores = students.map((student) => student.score);

  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores),
  };
}
console.log(calculateGrade(85));
console.log(filterStudents(students, 80));
console.log(averageScore(students));
console.log(searchByName(students, "sam"));
console.log(getSummary(students));
