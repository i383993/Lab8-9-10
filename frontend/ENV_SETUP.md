# Frontend Environment Variables Setup

## Required Environment Variables

Create a `.env` file in the `frontend` directory with the following variable:

```env
# Backend API URL
# For local development: http://localhost:5000
# For production: https://your-backend-app.onrender.com
REACT_APP_API_URL=http://localhost:5000
```

## For Local Development

```env
REACT_APP_API_URL=http://localhost:5000
```

## For Render Deployment

Set this in Render Dashboard → Your Static Site → Environment:
- `REACT_APP_API_URL` - Your backend Render URL (e.g., `https://exam-evaluation-backend.onrender.com`)

**Important:** 
- React environment variables must start with `REACT_APP_`
- After changing environment variables, Render will automatically rebuild
- For local development, restart the dev server after changing `.env`

