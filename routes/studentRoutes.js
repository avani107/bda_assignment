const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// CREATE student
router.post("/", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).send("Student Added Successfully");
    } catch (err) {
        res.status(400).send(err);
    }
});

// READ students
router.get("/", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// DELETE student
router.delete("/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send("Student Deleted Successfully");
});

module.exports = router;
