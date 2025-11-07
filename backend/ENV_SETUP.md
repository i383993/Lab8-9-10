# Environment Variables Setup

## Required Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://isaiah:mypassword123@cluster0.skyt4cp.mongodb.net/examdb?appName=Cluster0

# Server Port (Render will set this automatically)
PORT=5000

# JWT Secret Key (Change this to a strong random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Frontend URL (for CORS)
FRONTEND_URL=https://your-frontend-app.onrender.com

# Node Environment
NODE_ENV=production
```

## For Local Development

For local development, you can use these values:

```env
MONGODB_URI=mongodb+srv://isaiah:mypassword123@cluster0.skyt4cp.mongodb.net/examdb?appName=Cluster0
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## For Render Deployment

Set these in Render Dashboard → Your Service → Environment:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - A strong random string (generate with: `openssl rand -base64 32`)
- `FRONTEND_URL` - Your frontend Render URL (e.g., `https://exam-evaluation-frontend.onrender.com`)
- `NODE_ENV` - Set to `production`
- `PORT` - Render sets this automatically, no need to set manually

