const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Exam = require("../examModel");

// POST /addExam - Add a new exam record
router.post("/addExam", async (req, res) => {
  try {
    const { studentName, subject, marks, grade } = req.body;

    // Validation
    if (!studentName || !subject || marks === undefined || !grade) {
      return res.status(400).json({
        success: false,
        message: "❌ All fields are required: studentName, subject, marks, and grade"
      });
    }

    // Validate marks is a number
    if (typeof marks !== "number" || marks < 0) {
      return res.status(400).json({
        success: false,
        message: "❌ Marks must be a valid non-negative number"
      });
    }

    const exam = new Exam({
      studentName,
      subject,
      marks,
      grade
    });

    const savedExam = await exam.save();
    res.status(201).json({
      success: true,
      message: "✅ Exam record added successfully",
      data: savedExam
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error adding exam record",
      error: error.message
    });
  }
});

// GET /getExams - Fetch all exam records
router.get("/getExams", async (req, res) => {
  try {
    const exams = await Exam.find().sort({ createdAt: -1 }); // Sort by newest first
    res.status(200).json({
      success: true,
      count: exams.length,
      data: exams
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error fetching exam records",
      error: error.message
    });
  }
});

// PUT /updateExam/:id - Update an existing exam by ID
router.put("/updateExam/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { studentName, subject, marks, grade } = req.body;

    // Validate MongoDB ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "❌ Invalid exam ID format"
      });
    }

    // Check if exam exists
    const existingExam = await Exam.findById(id);
    if (!existingExam) {
      return res.status(404).json({
        success: false,
        message: "❌ Exam record not found"
      });
    }

    // Build update object with only provided fields
    const updateData = {};
    if (studentName !== undefined) updateData.studentName = studentName;
    if (subject !== undefined) updateData.subject = subject;
    if (marks !== undefined) {
      if (typeof marks !== "number" || marks < 0) {
        return res.status(400).json({
          success: false,
          message: "❌ Marks must be a valid non-negative number"
        });
      }
      updateData.marks = marks;
    }
    if (grade !== undefined) updateData.grade = grade;

    // Update the exam
    const updatedExam = await Exam.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "✅ Exam record updated successfully",
      data: updatedExam
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error updating exam record",
      error: error.message
    });
  }
});

// DELETE /deleteExam/:id - Delete an exam by ID
router.delete("/deleteExam/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "❌ Invalid exam ID format"
      });
    }

    // Check if exam exists and delete
    const deletedExam = await Exam.findByIdAndDelete(id);
    if (!deletedExam) {
      return res.status(404).json({
        success: false,
        message: "❌ Exam record not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "✅ Exam record deleted successfully",
      data: deletedExam
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error deleting exam record",
      error: error.message
    });
  }
});

// GET /getExam/:id - Get a single exam by ID (bonus route for completeness)
router.get("/getExam/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "❌ Invalid exam ID format"
      });
    }

    const exam = await Exam.findById(id);
    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "❌ Exam record not found"
      });
    }

    res.status(200).json({
      success: true,
      data: exam
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error fetching exam record",
      error: error.message
    });
  }
});

module.exports = router;

