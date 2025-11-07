# Exam Evaluation System - API Testing Guide

## Base URL
```
http://localhost:5000
```

## Endpoints

### 1. POST /addExam
Add a new exam record.

**Request Body:**
```json
{
  "studentName": "John Doe",
  "subject": "Mathematics",
  "marks": 85,
  "grade": "A"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "✅ Exam record added successfully",
  "data": {
    "_id": "...",
    "studentName": "John Doe",
    "subject": "Mathematics",
    "marks": 85,
    "grade": "A",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "❌ All fields are required: studentName, subject, marks, and grade"
}
```

---

### 2. GET /getExams
Fetch all exam records.

**Response (Success):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "...",
      "studentName": "John Doe",
      "subject": "Mathematics",
      "marks": 85,
      "grade": "A",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

### 3. GET /getExam/:id
Get a single exam record by ID.

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "studentName": "John Doe",
    "subject": "Mathematics",
    "marks": 85,
    "grade": "A",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Response (Error - Not Found):**
```json
{
  "success": false,
  "message": "❌ Exam record not found"
}
```

---

### 4. PUT /updateExam/:id
Update an existing exam record by ID.

**Request Body (all fields optional):**
```json
{
  "studentName": "Jane Doe",
  "subject": "Science",
  "marks": 90,
  "grade": "A+"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "✅ Exam record updated successfully",
  "data": {
    "_id": "...",
    "studentName": "Jane Doe",
    "subject": "Science",
    "marks": 90,
    "grade": "A+",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

### 5. DELETE /deleteExam/:id
Delete an exam record by ID.

**Response (Success):**
```json
{
  "success": true,
  "message": "✅ Exam record deleted successfully",
  "data": {
    "_id": "...",
    "studentName": "John Doe",
    "subject": "Mathematics",
    "marks": 85,
    "grade": "A"
  }
}
```

---

## Testing with Postman

### Setup
1. Start your server: `npm start` or `npm run dev`
2. Open Postman
3. Set base URL: `http://localhost:5000`

### Test Sequence

1. **Create Exam (POST /addExam)**
   - Method: POST
   - URL: `http://localhost:5000/addExam`
   - Body: JSON
   - Content:
     ```json
     {
       "studentName": "Alice Smith",
       "subject": "Physics",
       "marks": 92,
       "grade": "A"
     }
     ```

2. **Get All Exams (GET /getExams)**
   - Method: GET
   - URL: `http://localhost:5000/getExams`

3. **Get Single Exam (GET /getExam/:id)**
   - Method: GET
   - URL: `http://localhost:5000/getExam/{id_from_step_2}`

4. **Update Exam (PUT /updateExam/:id)**
   - Method: PUT
   - URL: `http://localhost:5000/updateExam/{id_from_step_2}`
   - Body: JSON
   - Content:
     ```json
     {
       "marks": 95,
       "grade": "A+"
     }
     ```

5. **Delete Exam (DELETE /deleteExam/:id)**
   - Method: DELETE
   - URL: `http://localhost:5000/deleteExam/{id_from_step_2}`

---

## Testing with cURL

### Add Exam
```bash
curl -X POST http://localhost:5000/addExam \
  -H "Content-Type: application/json" \
  -d '{
    "studentName": "Bob Johnson",
    "subject": "Chemistry",
    "marks": 88,
    "grade": "A"
  }'
```

### Get All Exams
```bash
curl http://localhost:5000/getExams
```

### Get Single Exam
```bash
curl http://localhost:5000/getExam/{exam_id}
```

### Update Exam
```bash
curl -X PUT http://localhost:5000/updateExam/{exam_id} \
  -H "Content-Type: application/json" \
  -d '{
    "marks": 90,
    "grade": "A+"
  }'
```

### Delete Exam
```bash
curl -X DELETE http://localhost:5000/deleteExam/{exam_id}
```

---

## Error Handling

All endpoints return consistent error responses:

- **400 Bad Request**: Invalid input (missing fields, invalid data types)
- **404 Not Found**: Exam record not found
- **500 Internal Server Error**: Server/database errors

All errors follow this format:
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error message"
}
```

---

## Notes

- All exam records include `createdAt` and `updatedAt` timestamps (automatically managed)
- Grade field is automatically converted to uppercase
- Marks must be non-negative numbers
- All string fields are trimmed automatically
- MongoDB ObjectId validation is performed for update/delete operations

