# SeaSentinel MVP - Quick Start Guide

Get SeaSentinel up and running in minutes!

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Set Up Environment
```bash
# Copy environment template
cp backend/env.example backend/.env

# Edit backend/.env with your Twilio credentials
# Add your demo phone numbers
```

### 3. Start Development
```bash
# Start backend and frontend
npm run dev

# In another terminal, start mobile app
npm run mobile
```

## 📱 Access the Apps

- **Website**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Mobile**: Scan QR code with Expo Go app

## 🧪 Test the MVP

### 1. Report a Hazard (Immediate Alert Demo)
- Go to "Report Hazard" page
- Click on any mock hazard example to auto-fill the form
- Submit the hazard report
- **Your phone will immediately receive a call** with an emergency alert warning about dangerous activities like boating and swimming

### 2. Live Weather Integration
- Go to "Live Map" page
- Click "Update Weather" to fetch real-time weather data
- See weather-based hazards from KeaWeather, IMD, and OpenWeather APIs
- Weather data updates automatically every 5 minutes

### 3. Send Alerts (Admin)
- Go to "Admin Dashboard"
- Create an SMS or voice alert
- Check your demo phone numbers

### 4. Test Helpline
- Call the helpline number
- Follow voice prompts
- Test different languages

## 🔧 Configuration

### Demo Phone Numbers
Add your test phone numbers in `backend/.env`:
```env
DEMO_PHONE_NUMBERS=+919884481027,+919884481025,+919884415499
```

### Twilio Setup
1. Create account at [twilio.com](https://twilio.com)
2. Get Account SID and Auth Token
3. Purchase a phone number
4. Add credentials to `.env`

## 📦 Deployment

### Website (Netlify)
1. Build: `cd frontend && npm run build`
2. Drag `build` folder to Netlify

### Backend (Railway/Heroku)
1. Push to GitHub
2. Connect to Railway/Heroku
3. Set environment variables
4. Deploy

### Mobile (Expo)
1. Install EAS CLI: `npm install -g eas-cli`
2. Build: `eas build --platform all`

## 🆘 Troubleshooting

### Common Issues
- **CORS errors**: Check API URL in frontend
- **Twilio errors**: Verify phone number format (E.164)
- **Database issues**: Check file permissions

### Need Help?
- Check logs in terminal
- Review API docs at `/docs`
- Test endpoints with Swagger UI

## 🎯 Features Demonstrated

✅ **Live Hazard Map** - Interactive map with hazard markers  
✅ **Real-time Weather Integration** - KeaWeather, IMD, OpenWeather APIs  
✅ **Citizen Reporting** - Photo, location, description reports  
✅ **Immediate Alert System** - Auto-calls demo numbers when hazard reported  
✅ **Mock Hazard Examples** - Pre-filled forms for easy testing  
✅ **Social Media Feed** - Mock Twitter hazard posts  
✅ **SMS Alerts** - Multi-language SMS to demo numbers  
✅ **AI Voice Calls** - Interactive voice with language selection  
✅ **Helpline** - AI voice assistant for hazard info  
✅ **Admin Dashboard** - Trigger alerts and monitor system  

## 🌊 Ocean Theme

The entire app uses a beautiful ocean-inspired design:
- **Colors**: Ocean blues and wave gradients
- **Animations**: Smooth wave-like transitions
- **Icons**: Ocean-themed emojis and symbols
- **Typography**: Clean, modern fonts

## 📞 Demo Numbers

For testing, use these demo numbers:
- `+919884481027` - Your primary number
- `+919884481025` - Secondary test number
- `+919884415499` - Third test number

These are configured in the `.env` file and will receive immediate alerts when hazards are reported.

---

**Ready to protect coastal communities!** 🚨🌊
