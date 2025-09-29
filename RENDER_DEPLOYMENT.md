# SeaSentinel Render Deployment Guide

This guide will help you deploy SeaSentinel to Render for both backend and frontend services.

## Prerequisites

1. **Render Account**: Sign up at [render.com](https://render.com)
2. **GitHub Repository**: Your code should be pushed to GitHub
3. **Environment Variables**: Have your API keys ready

## Backend Deployment

### Step 1: Create Backend Service

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository: `Keshav-Giri-2006/SeaSentinel`
4. Configure the service:
   - **Name**: `seasentinel-backend`
   - **Environment**: `Python 3`
   - **Build Command**: `cd backend && pip install -r requirements.txt`
   - **Start Command**: `cd backend && python -m uvicorn main:app --host 0.0.0.0 --port $PORT`

### Step 2: Set Environment Variables

In the Render dashboard, go to your backend service → Environment tab:

```
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
DEMO_PHONE_NUMBERS=+919884481027,+919514358090,+919841216968,+919841843705,+919629693006,+916381256178
HELPLINE_PHONE_NUMBER=+919884481027
KEAWEATHER_API_KEY=your_keaweather_api_key
IMD_API_KEY=your_imd_api_key
OPENWEATHER_API_KEY=your_openweather_api_key
FRONTEND_URL=https://seasentinel-frontend.onrender.com
```

### Step 3: Deploy

Click "Create Web Service" and wait for deployment to complete.

**Note**: Your backend URL will be: `https://seasentinel-backend.onrender.com`

## Frontend Deployment

### Step 1: Create Static Site

1. In Render Dashboard, click "New +" → "Static Site"
2. Connect your GitHub repository: `Keshav-Giri-2006/SeaSentinel`
3. Configure the service:
   - **Name**: `seasentinel-frontend`
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/build`

### Step 2: Set Environment Variables

In the frontend service → Environment tab:

```
REACT_APP_API_URL=https://seasentinel-backend.onrender.com
```

### Step 3: Deploy

Click "Create Static Site" and wait for deployment to complete.

**Note**: Your frontend URL will be: `https://seasentinel-frontend.onrender.com`

## Alternative: Single Service Deployment

You can also deploy both backend and frontend as a single service using the `render.yaml` file:

1. In Render Dashboard, click "New +" → "Blueprint"
2. Connect your GitHub repository
3. Render will automatically detect and use the `render.yaml` configuration

## Testing Your Deployment

1. **Backend Health Check**: Visit `https://seasentinel-backend.onrender.com/api/health`
2. **Frontend**: Visit `https://seasentinel-frontend.onrender.com`
3. **Test Features**:
   - Report a hazard
   - Check social feed
   - Test admin dashboard
   - Verify SMS alerts

## Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check Python version (3.9.18 recommended)
   - Verify all dependencies in `requirements.txt`
   - Check build logs in Render dashboard

2. **CORS Errors**:
   - Ensure `FRONTEND_URL` is set correctly
   - Check allowed origins in `main.py`

3. **Database Issues**:
   - SQLite database is created automatically
   - For production, consider upgrading to PostgreSQL

4. **Environment Variables**:
   - Double-check all required variables are set
   - Ensure no typos in variable names

### Logs

- View logs in Render dashboard → Your Service → Logs
- Backend logs show API requests and errors
- Frontend logs show build process

## Production Considerations

1. **Database**: Upgrade to PostgreSQL for production
2. **File Storage**: Use AWS S3 or similar for image uploads
3. **Monitoring**: Set up health checks and monitoring
4. **Security**: Review CORS settings and API security
5. **Scaling**: Consider upgrading to paid plans for better performance

## Environment Variables Reference

### Backend (.env)
```bash
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_number

# Demo Phone Numbers (comma-separated)
DEMO_PHONE_NUMBERS=+919884481027,+919514358090,+919841216968,+919841843705,+919629693006,+916381256178

# Helpline Configuration
HELPLINE_PHONE_NUMBER=+919884481027

# Weather API Keys
KEAWEATHER_API_KEY=your_keaweather_api_key
IMD_API_KEY=your_imd_api_key
OPENWEATHER_API_KEY=your_openweather_api_key

# Frontend URL (for CORS)
FRONTEND_URL=https://seasentinel-frontend.onrender.com
```

### Frontend (.env)
```bash
REACT_APP_API_URL=https://seasentinel-backend.onrender.com
```

## Support

If you encounter issues:
1. Check the Render documentation
2. Review the build logs
3. Verify environment variables
4. Test locally first

## Next Steps

After successful deployment:
1. Set up custom domains (optional)
2. Configure monitoring and alerts
3. Set up automated deployments from GitHub
4. Consider upgrading to paid plans for better performance
