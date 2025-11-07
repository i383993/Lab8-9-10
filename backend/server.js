const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const examRoutes = require("./routes/examRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
const allowedOrigins = [
  'http://localhost:3000',
  process.env.FRONTEND_URL
].filter(Boolean); // Remove undefined values

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    // In development, allow all origins
    if (process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    // In production, check allowed origins
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(bodyParser.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://isaiah:mypassword123@cluster0.skyt4cp.mongodb.net/examdb?appName=Cluster0";

mongoose.connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
  res.json({ 
    message: "Backend server is running!",
    endpoints: {
      "Auth": {
        "POST /auth/register": "Register a new user",
        "POST /auth/login": "Login user",
        "GET /auth/verify": "Verify JWT token"
      },
      "Exams": {
        "POST /addExam": "Add a new exam record",
        "GET /getExams": "Fetch all exam records",
        "GET /getExam/:id": "Get a single exam by ID",
        "PUT /updateExam/:id": "Update an existing exam by ID",
        "DELETE /deleteExam/:id": "Delete an exam by ID"
      }
    }
  });
});

// Use routes
app.use("/", examRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
