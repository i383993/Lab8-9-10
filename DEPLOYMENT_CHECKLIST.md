# Quick Deployment Checklist

## ✅ Pre-Deployment Checklist

Before deploying, make sure:

- [x] Code is committed to GitHub repository
- [x] MongoDB Atlas cluster is running
- [x] MongoDB Atlas IP whitelist allows all IPs (`0.0.0.0/0`) or Render IPs
- [x] All environment variables are documented

## 🚀 Deployment Steps

### Backend Deployment

1. **Create Web Service on Render**
   - Name: `exam-evaluation-backend`
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`

2. **Set Environment Variables:**
   ```
   MONGODB_URI=mongodb+srv://isaiah:mypassword123@cluster0.skyt4cp.mongodb.net/examdb?appName=Cluster0
   JWT_SECRET=<generate-a-random-string>
   FRONTEND_URL=https://<your-frontend-url>.onrender.com
   NODE_ENV=production
   ```

3. **Deploy and copy the backend URL**

### Frontend Deployment

1. **Create Static Site on Render**
   - Name: `exam-evaluation-frontend`
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `build`

2. **Set Environment Variables:**
   ```
   REACT_APP_API_URL=https://<your-backend-url>.onrender.com
   ```

3. **Deploy and copy the frontend URL**

### Final Step

1. **Update Backend CORS:**
   - Go to backend service → Environment
   - Update `FRONTEND_URL` with your frontend URL
   - Save (will auto-redeploy)

## 🔑 Generate JWT Secret

Run this command to generate a secure JWT secret:
```bash
openssl rand -base64 32
```

Or use an online generator: https://randomkeygen.com/

## 📝 What I Need From You

**Nothing!** The code is ready. Just follow the steps in `RENDER_DEPLOYMENT_GUIDE.md`.

The only thing you'll need to do:
1. Sign up for Render (if you haven't)
2. Connect your GitHub repo
3. Follow the deployment steps
4. Set the environment variables as shown above

## 🆘 Quick Troubleshooting

**Backend won't start?**
- Check build logs
- Verify `package.json` has `"start": "node server.js"`

**Frontend can't connect?**
- Verify `REACT_APP_API_URL` is set correctly
- Check browser console for errors
- Ensure backend is deployed first

**CORS errors?**
- Make sure `FRONTEND_URL` in backend matches frontend URL exactly
- No trailing slashes
- Include `https://`

---

**Ready to deploy! Follow `RENDER_DEPLOYMENT_GUIDE.md` for detailed steps.**

