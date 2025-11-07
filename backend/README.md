# Exam Evaluation System - Backend

## ✅ Completed Features

### CRUD API Routes
All CRUD operations have been implemented with proper error handling:

- ✅ **POST /addExam** - Add a new exam record
- ✅ **GET /getExams** - Fetch all exam records
- ✅ **GET /getExam/:id** - Get a single exam by ID (bonus route)
- ✅ **PUT /updateExam/:id** - Update an existing exam by ID
- ✅ **DELETE /deleteExam/:id** - Delete an exam by ID

### Project Structure
```
backend/
├── routes/
│   └── examRoutes.js      # All CRUD routes using Express Router
├── examModel.js           # Mongoose schema with validation & timestamps
├── server.js              # Express server setup
├── package.json
└── API_TESTING_GUIDE.md   # Detailed API testing instructions
```

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Server
```bash
# Development mode (with nodemon for auto-reload)
npm run dev

# Production mode
npm start
```

### 3. Verify Server is Running
Visit `http://localhost:5000` in your browser. You should see:
```json
{
  "message": "Backend server is running!",
  "endpoints": { ... }
}
```

## 📋 API Endpoints

### Base URL
```
http://localhost:5000
```

### Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/addExam` | Add a new exam record |
| GET | `/getExams` | Fetch all exam records |
| GET | `/getExam/:id` | Get a single exam by ID |
| PUT | `/updateExam/:id` | Update an exam record |
| DELETE | `/deleteExam/:id` | Delete an exam record |

## 🧪 Testing

### Quick Test with Postman
1. Start the server
2. Import the endpoints from `API_TESTING_GUIDE.md`
3. Test each endpoint following the guide

### Example Request (Add Exam)
```bash
POST http://localhost:5000/addExam
Content-Type: application/json

{
  "studentName": "John Doe",
  "subject": "Mathematics",
  "marks": 85,
  "grade": "A"
}
```

## 📝 Features

### Data Validation
- ✅ All required fields validation
- ✅ Marks must be non-negative numbers
- ✅ MongoDB ObjectId validation for update/delete operations
- ✅ Automatic string trimming and uppercase conversion for grades

### Error Handling
- ✅ Consistent error response format
- ✅ Proper HTTP status codes (400, 404, 500)
- ✅ Detailed error messages

### Database Features
- ✅ Automatic timestamps (createdAt, updatedAt)
- ✅ Mongoose schema validation
- ✅ MongoDB Atlas connection

## 🔧 Technologies Used

- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **Body-parser** - Request body parsing

## 📚 Next Steps

After testing all endpoints:

1. **Frontend Development** - Create React frontend
2. **Frontend Connection** - Connect frontend to backend via Axios
3. **Testing** - End-to-end testing
4. **Deployment** - Deploy backend and frontend

## 📖 Documentation

See `API_TESTING_GUIDE.md` for detailed API documentation and testing examples.

