const mongoose = require("mongoose");

const examSchema = new mongoose.Schema({
  studentName: { 
    type: String, 
    required: [true, "Student name is required"],
    trim: true
  },
  subject: { 
    type: String, 
    required: [true, "Subject is required"],
    trim: true
  },
  marks: { 
    type: Number, 
    required: [true, "Marks are required"],
    min: [0, "Marks cannot be negative"]
  },
  grade: { 
    type: String, 
    required: [true, "Grade is required"],
    trim: true,
    uppercase: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields automatically
});

module.exports = mongoose.model("Exam", examSchema);
