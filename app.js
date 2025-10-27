const express = require("express");
const mongoose = require("mongoose");
const Student = require("./studentModel");

const app = express();
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb+srv://juttumanikanta52:TrkLsHSgqa%216xcw@dt.eexll2a.mongodb.net/studentdb?retryWrites=true&w=majority&appName=dt")
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Insert student record
app.post("/add-student", async(req, res) => {
    try {
        const { name, age, branch, rollNo } = req.body;

        const newStudent = new Student({ name, age, branch, rollNo });
        await newStudent.save();

        res.status(201).json({ message: "Student record inserted!", student: newStudent });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ✅ Get all students
app.get("/students", async(req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));