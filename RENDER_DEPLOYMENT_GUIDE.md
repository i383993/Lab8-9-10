# Render Deployment Guide - Exam Evaluation System

This guide will help you deploy both the backend and frontend to Render.

## 📋 Prerequisites

1. GitHub repository set up (you already have this)
2. Render account (sign up at https://render.com)
3. MongoDB Atlas cluster (you already have this)

## 🗂️ Project Structure

Your repository should have this structure:
```
exam-evaluation/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── routes/
│   └── ...
├── frontend/
│   ├── package.json
│   ├── src/
│   └── ...
└── README.md
```

## 🚀 Step 1: Deploy Backend

### 1.1 Create Backend Web Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository: `i383993/Lab8-9-10`
4. Configure the service:
   - **Name**: `exam-evaluation-backend` (or any name you prefer)
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### 1.2 Set Environment Variables

In the Render dashboard, go to **Environment** tab and add:

```
MONGODB_URI=mongodb+srv://isaiah:mypassword123@cluster0.skyt4cp.mongodb.net/examdb?appName=Cluster0
JWT_SECRET=your-super-secret-jwt-key-change-this-to-a-random-string
FRONTEND_URL=https://your-frontend-app.onrender.com
NODE_ENV=production
```

**Important Notes:**
- Replace `your-frontend-app.onrender.com` with your actual frontend URL (you'll get this after deploying frontend)
- Change `JWT_SECRET` to a strong random string (you can generate one using: `openssl rand -base64 32`)
- Keep `MONGODB_URI` as your current connection string

### 1.3 Deploy Backend

1. Click **"Create Web Service"**
2. Wait for deployment to complete (usually 2-5 minutes)
3. Copy your backend URL (e.g., `https://exam-evaluation-backend.onrender.com`)

## 🎨 Step 2: Deploy Frontend

### 2.1 Create Frontend Static Site on Render

1. In Render Dashboard, click **"New +"** → **"Static Site"**
2. Connect your GitHub repository: `i383993/Lab8-9-10`
3. Configure the service:
   - **Name**: `exam-evaluation-frontend` (or any name you prefer)
   - **Branch**: `main`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`

### 2.2 Set Environment Variables

In the **Environment** tab, add:

```
REACT_APP_API_URL=https://your-backend-app.onrender.com
```

**Important:** Replace `your-backend-app.onrender.com` with your actual backend URL from Step 1.3

### 2.3 Deploy Frontend

1. Click **"Create Static Site"**
2. Wait for build and deployment to complete (usually 3-7 minutes)
3. Copy your frontend URL (e.g., `https://exam-evaluation-frontend.onrender.com`)

## 🔄 Step 3: Update Environment Variables

### 3.1 Update Backend CORS

Go back to your backend service on Render:
1. Navigate to **Environment** tab
2. Update `FRONTEND_URL` with your actual frontend URL from Step 2.3
3. Click **"Save Changes"**
4. Render will automatically redeploy

### 3.2 Update Frontend API URL (if needed)

If you need to change the backend URL:
1. Go to frontend service → **Environment** tab
2. Update `REACT_APP_API_URL` with your backend URL
3. Click **"Save Changes"**
4. Render will rebuild and redeploy

## ✅ Step 4: Verify Deployment

1. **Test Backend:**
   - Visit: `https://your-backend-app.onrender.com`
   - You should see a JSON response with available endpoints

2. **Test Frontend:**
   - Visit: `https://your-frontend-app.onrender.com`
   - You should see the login page
   - Try registering a new account
   - Test login functionality

## 🔧 Troubleshooting

### Backend Issues

**Problem:** Backend deployment fails
- **Solution:** Check build logs in Render dashboard
- Ensure `package.json` has correct start script
- Verify root directory is set to `backend`

**Problem:** MongoDB connection error
- **Solution:** 
  - Verify `MONGODB_URI` is correct in environment variables
  - Check MongoDB Atlas IP whitelist (add `0.0.0.0/0` to allow all IPs)
  - Verify MongoDB Atlas cluster is running

**Problem:** CORS errors
- **Solution:**
  - Verify `FRONTEND_URL` matches your frontend URL exactly
  - Check for trailing slashes
  - Ensure frontend URL includes `https://`

### Frontend Issues

**Problem:** Frontend build fails
- **Solution:**
  - Check build logs for errors
  - Ensure all dependencies are in `package.json`
  - Verify `REACT_APP_API_URL` is set correctly

**Problem:** Can't connect to backend
- **Solution:**
  - Verify `REACT_APP_API_URL` is set to your backend URL
  - Check browser console for CORS errors
  - Ensure backend is deployed and running

**Problem:** Environment variables not working
- **Solution:**
  - React environment variables must start with `REACT_APP_`
  - Rebuild the frontend after changing environment variables
  - Clear browser cache

## 📝 Environment Variables Summary

### Backend (.env or Render Environment Variables)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/examdb
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=https://your-frontend-app.onrender.com
NODE_ENV=production
PORT=5000  # Render sets this automatically
```

### Frontend (Render Environment Variables)
```env
REACT_APP_API_URL=https://your-backend-app.onrender.com
```

## 🔐 Security Notes

1. **Never commit `.env` files** - They're in `.gitignore`
2. **Use strong JWT_SECRET** - Generate a random string
3. **Keep MongoDB credentials secure** - Don't share your connection string
4. **Update MongoDB Atlas IP whitelist** - Allow Render IPs or use `0.0.0.0/0` for development

## 🎯 Quick Checklist

- [ ] Backend deployed on Render
- [ ] Backend environment variables set
- [ ] Backend URL copied
- [ ] Frontend deployed on Render
- [ ] Frontend environment variables set (with backend URL)
- [ ] Backend `FRONTEND_URL` updated with frontend URL
- [ ] Both services tested and working
- [ ] MongoDB Atlas IP whitelist updated

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [React Environment Variables](https://create-react-app.dev/docs/adding-custom-environment-variables/)

## 🆘 Need Help?

If you encounter issues:
1. Check Render deployment logs
2. Check browser console for frontend errors
3. Verify all environment variables are set correctly
4. Ensure MongoDB Atlas is accessible

---

**Good luck with your deployment! 🚀**

