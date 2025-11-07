# Exam Evaluation System - Frontend

A modern React-based frontend for the Exam Evaluation System.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Backend server running on `http://localhost:5000`

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## 📋 Features

### ✅ CRUD Operations
- **Create**: Add new exam records with validation
- **Read**: View all exam records in a beautiful table
- **Update**: Edit existing exam records
- **Delete**: Remove exam records with confirmation

### 🎨 UI Features
- Modern, responsive design
- Gradient background
- Smooth animations and transitions
- Real-time notifications
- Form validation with error messages
- Loading states
- Empty state handling

### 📊 Components

1. **ExamForm**: Form for adding/editing exams
   - Client-side validation
   - Grade dropdown selection
   - Real-time error feedback

2. **ExamList**: Table displaying all exam records
   - Responsive table design
   - Color-coded grade badges
   - Edit and delete actions
   - Formatted dates

3. **Notification**: Toast notifications for user feedback
   - Success, error, warning, and info types
   - Auto-dismiss after 4 seconds
   - Smooth animations

## 🛠️ Technologies Used

- **React 18** - UI library
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with gradients and animations

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ExamForm.js
│   │   ├── ExamList.js
│   │   ├── Notification.js
│   │   └── Notification.css
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🔌 API Integration

The frontend connects to the backend API at `http://localhost:5000`:

- `GET /getExams` - Fetch all exams
- `GET /getExam/:id` - Get single exam
- `POST /addExam` - Add new exam
- `PUT /updateExam/:id` - Update exam
- `DELETE /deleteExam/:id` - Delete exam

## 🎯 Usage

### Adding an Exam
1. Fill in the form with student details
2. Select marks and grade
3. Click "Add Exam"
4. Success notification will appear

### Editing an Exam
1. Click "Edit" button on any exam record
2. Form will populate with existing data
3. Make changes and click "Update Exam"
4. Or click "Cancel" to discard changes

### Deleting an Exam
1. Click "Delete" button on any exam record
2. Confirm deletion in the popup
3. Exam will be removed from the list

## 🎨 Customization

### Changing API URL
Edit `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://your-backend-url:5000';
```

### Styling
All styles are in:
- `src/App.css` - Main application styles
- `src/components/Notification.css` - Notification styles
- `src/index.css` - Global styles

## 🚀 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📝 Notes

- Make sure the backend server is running before starting the frontend
- CORS is enabled on the backend to allow frontend requests
- All API calls include proper error handling
- Form validation prevents invalid data submission

## 🐛 Troubleshooting

### Backend Connection Issues
- Verify backend is running on port 5000
- Check CORS settings in backend
- Verify API_BASE_URL in `src/services/api.js`

### Port Already in Use
If port 3000 is already in use, React will prompt you to use a different port.

## 📄 License

ISC

