# SeaSentinel Deployment Guide

This guide provides step-by-step instructions for deploying the SeaSentinel MVP.

## Prerequisites

- Node.js 18+
- Python 3.9+
- Expo CLI
- Twilio account
- Netlify account (for website)
- Railway/Heroku account (for backend)

## Quick Start

### 1. Install Dependencies

```bash
# Install all dependencies
npm run install-all
```

### 2. Environment Setup

1. Copy the environment template:
   ```bash
   cp backend/env.example backend/.env
   ```

2. Add your API keys to `backend/.env`:
   ```env
   TWILIO_ACCOUNT_SID=your_twilio_account_sid
   TWILIO_AUTH_TOKEN=your_twilio_auth_token
   TWILIO_PHONE_NUMBER=your_twilio_phone_number
   DEMO_PHONE_NUMBERS=+1234567890,+1987654321
   HELPLINE_PHONE_NUMBER=+1234567890
   SECRET_KEY=your_secret_key_here
   ```

### 3. Start Development Servers

```bash
# Start backend and frontend
npm run dev

# In another terminal, start mobile app
npm run mobile
```

## Deployment Options

### Website (Netlify)

#### Option 1: Direct Folder Upload
1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Go to [Netlify](https://netlify.com)
3. Drag and drop the `frontend/build` folder
4. Your site will be live!

#### Option 2: Git Integration
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy automatically on every push

### Backend (Railway/Heroku)

#### Railway Deployment
1. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```
2. Login and deploy:
   ```bash
   cd backend
   railway login
   railway init
   railway up
   ```

#### Heroku Deployment
1. Install Heroku CLI
2. Create Heroku app:
   ```bash
   cd backend
   heroku create seasentinel-backend
   ```
3. Set environment variables:
   ```bash
   heroku config:set TWILIO_ACCOUNT_SID=your_sid
   heroku config:set TWILIO_AUTH_TOKEN=your_token
   # ... other variables
   ```
4. Deploy:
   ```bash
   git push heroku main
   ```

### Mobile App (Expo)

#### Development
1. Install Expo CLI:
   ```bash
   npm install -g @expo/cli
   ```
2. Start the development server:
   ```bash
   cd mobile
   npx expo start
   ```
3. Scan QR code with Expo Go app

#### Production Build
1. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```
2. Configure EAS:
   ```bash
   cd mobile
   eas build:configure
   ```
3. Build for production:
   ```bash
   eas build --platform all
   ```

## Environment Variables

### Backend (.env)
```env
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Database
DATABASE_URL=sqlite:///./seasentinel.db

# Demo Configuration
DEMO_PHONE_NUMBERS=+1234567890,+1987654321,+1555123456
HELPLINE_PHONE_NUMBER=+1234567890

# Security
SECRET_KEY=your_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend-url.com
```

### Mobile (app.json)
```json
{
  "expo": {
    "extra": {
      "apiUrl": "https://your-backend-url.com"
    }
  }
}
```

## Twilio Setup

1. Create a Twilio account at [twilio.com](https://twilio.com)
2. Get your Account SID and Auth Token from the console
3. Purchase a phone number for SMS and voice calls
4. Configure webhooks for voice calls:
   - Voice URL: `https://your-backend-url.com/api/helpline/webhook`
   - HTTP Method: POST

## Testing the MVP

### 1. Test Hazard Reporting
- Visit the website or open the mobile app
- Go to "Report Hazard"
- Fill out the form and submit
- Check the admin dashboard for the new report

### 2. Test SMS Alerts
- Go to Admin Dashboard
- Create an SMS alert
- Check the demo phone numbers for messages

### 3. Test Voice Alerts
- Create a voice alert in the admin dashboard
- The demo numbers will receive calls with language selection
- Test the interactive voice response

### 4. Test Helpline
- Call the helpline number
- Follow the voice prompts
- Test different languages

## Production Considerations

### Security
- Use HTTPS for all endpoints
- Implement proper authentication
- Validate all user inputs
- Use environment variables for secrets

### Performance
- Enable database indexing
- Implement caching
- Use CDN for static assets
- Optimize images

### Monitoring
- Set up error tracking (Sentry)
- Monitor API performance
- Track user analytics
- Set up uptime monitoring

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend CORS is configured for your frontend domain
   - Check API URL in frontend environment variables

2. **Twilio Errors**
   - Verify phone numbers are in E.164 format
   - Check Twilio account balance
   - Ensure webhook URLs are accessible

3. **Database Issues**
   - Check database file permissions
   - Ensure database is initialized
   - Verify connection string

4. **Mobile App Issues**
   - Check API URL in app.json
   - Ensure backend is accessible from mobile device
   - Check network connectivity

### Support

For issues and questions:
- Check the logs in your deployment platform
- Review the API documentation at `/docs` endpoint
- Test endpoints using the Swagger UI

## Next Steps

After successful deployment:
1. Set up monitoring and alerting
2. Implement user authentication
3. Add more hazard types and features
4. Integrate with real social media APIs
5. Scale the infrastructure as needed

