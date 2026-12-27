const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Temporary database
let students = [];
// GET all students
app.get("/students", (req, res) => {
  res.status(200).json({
    message: "Students retrieved successfully",
    data: students,
  });
});
// GET - Retrieve one student
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.status(200).json({
    message: "Student retrieved successfully",
    data: student,
  });
});
// POST - Create a student
app.post("/students", (req, res) => {
  const { id, name, department, year } = req.body;

  if (!id || !name || !department || !year) {
    return res.status(400).json({
      message: "All student fields are required",
    });
  }

  if (students.some((s) => s.id === Number(id))) {
    return res.status(409).json({
      message: "Student ID already exists",
    });
  }

  const newStudent = {
    id: Number(id),
    name,
    department,
    year: Number(year),
  };
  if (
    !Number.isInteger(Number(id)) ||
    Number(id) <= 0 ||
    !Number.isInteger(Number(year)) ||
    Number(year) <= 0
  ) {
    return res.status(400).json({
      message: "ID and year must be positive integers",
    });
  }
  students.push(newStudent);

  res.status(201).json({
    message: "Student created successfully",
    data: newStudent,
  });
});
// PUT - Update a student
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);
  const { name, department, year } = req.body;

  if (!name || !department || !year) {
    return res.status(400).json({
      message: "All student fields are required",
    });
  }
  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }
  if (!Number.isInteger(Number(year)) || Number(year) <= 0) {
    return res.status(400).json({
      message: "Year must be a positive integer",
    });
  }
  student.name = req.body.name;
  student.department = req.body.department;
  student.year = Number(year);

  res.status(200).json({
    message: "Student updated successfully",
    data: student,
  });
});
// DELETE - Remove a student
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const studentIndex = students.findIndex((s) => s.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  const deletedStudent = students.splice(studentIndex, 1);

  res.status(200).json({
    message: "Student deleted successfully",
    data: deletedStudent[0],
  });
});
// Global error-handling middleware
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(err.status || 500).json({
    message:
      err.status === 400 ? "Invalid JSON format" : "Internal server error",
  });
});
// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
