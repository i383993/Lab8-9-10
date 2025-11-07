# Authentication Guide - Exam Evaluation System

## 🔐 Authentication Features

The Exam Evaluation System now includes a complete authentication system with login and registration.

## ✅ What's Been Added

### Backend
- ✅ User model with password hashing (bcryptjs)
- ✅ JWT token-based authentication
- ✅ Login endpoint (`POST /auth/login`)
- ✅ Register endpoint (`POST /auth/register`)
- ✅ Token verification endpoint (`GET /auth/verify`)

### Frontend
- ✅ Beautiful login/register page
- ✅ Automatic token storage in localStorage
- ✅ Protected routes (main app only accessible after login)
- ✅ Logout functionality
- ✅ User welcome message
- ✅ Token verification on app load

## 🚀 How to Use

### 1. Start the Backend
```bash
cd backend
npm start
```

### 2. Start the Frontend
```bash
cd frontend
npm start
```

### 3. Register a New Account

1. Open `http://localhost:3000` in your browser
2. You'll see the login page
3. Click "Register here" link at the bottom
4. Fill in the registration form:
   - **Username**: At least 3 characters
   - **Email**: Valid email address
   - **Password**: At least 6 characters
   - **Confirm Password**: Must match password
5. Click "Register"
6. You'll be automatically logged in and redirected to the main app

### 4. Login to Existing Account

1. On the login page, enter:
   - **Email**: Your registered email
   - **Password**: Your password
2. Click "Login"
3. You'll be redirected to the main app

### 5. Logout

1. Click the "Logout" button in the top right corner
2. You'll be redirected back to the login page

## 📋 API Endpoints

### Register User
```bash
POST http://localhost:5000/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "✅ User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "username": "john_doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

### Login User
```bash
POST http://localhost:5000/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "✅ Login successful",
  "data": {
    "user": {
      "id": "...",
      "username": "john_doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

### Verify Token
```bash
GET http://localhost:5000/auth/verify
Authorization: Bearer jwt_token_here
```

## 🔒 Security Features

1. **Password Hashing**: All passwords are hashed using bcryptjs before storage
2. **JWT Tokens**: Secure token-based authentication
3. **Token Expiration**: Tokens expire after 7 days
4. **Input Validation**: Both frontend and backend validation
5. **Protected Routes**: Main app only accessible after authentication

## 📁 Files Created/Modified

### Backend
- `backend/userModel.js` - User schema with password hashing
- `backend/routes/authRoutes.js` - Authentication routes
- `backend/server.js` - Updated to include auth routes
- `backend/package.json` - Added bcryptjs and jsonwebtoken

### Frontend
- `frontend/src/components/Login.js` - Login/Register component
- `frontend/src/components/Login.css` - Login page styles
- `frontend/src/App.js` - Updated with authentication logic
- `frontend/src/services/api.js` - Added auth API methods and token interceptor
- `frontend/src/App.css` - Updated header styles for logout button

## 🎨 UI Features

### Login Page
- Modern, centered card design
- Smooth animations
- Toggle between login and register modes
- Form validation with error messages
- Loading states during authentication

### Main App
- Welcome message with username
- Logout button in header
- Protected content (only visible after login)

## 🧪 Testing

### Test Registration
1. Register a new user with:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `test123`
2. Verify you're logged in automatically
3. Check that your username appears in the header

### Test Login
1. Logout
2. Login with the same credentials
3. Verify you can access the main app

### Test Token Persistence
1. Login
2. Refresh the page
3. Verify you remain logged in (token stored in localStorage)

### Test Logout
1. Click logout
2. Verify you're redirected to login page
3. Verify you can't access the main app without logging in again

## 🔧 Troubleshooting

### "Invalid email or password" Error
- Check that you're using the correct email and password
- Make sure the user exists (try registering first)
- Check backend console for errors

### Token Expired
- Tokens expire after 7 days
- Simply login again to get a new token

### Can't Access Main App
- Make sure you're logged in
- Check browser console for errors
- Verify backend is running
- Check localStorage for token (DevTools > Application > Local Storage)

### Registration Fails
- Check that username and email are unique
- Verify all fields are filled correctly
- Check password requirements (min 6 characters)
- Check backend console for validation errors

## 📝 Notes

- Tokens are stored in browser localStorage
- Passwords are never sent back from the server
- All API requests automatically include the token in headers
- The app checks token validity on every page load
- Invalid/expired tokens automatically log the user out

## 🚀 Next Steps (Optional Enhancements)

1. **Password Reset**: Add forgot password functionality
2. **Email Verification**: Send verification emails
3. **Remember Me**: Add option to extend token expiration
4. **Role-Based Access**: Add admin/user roles
5. **Session Management**: Track active sessions
6. **Two-Factor Authentication**: Add 2FA for extra security

---

**Happy Coding! 🔐**

