# SeaSentinel MVP

A full-stack platform providing real-time ocean hazard alerts to coastal communities, especially fishermen and their families.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

## 🌊 Features

* **Live Hazard Map**: Real-time visualization of ocean hazards with weather overlays
* **Citizen Reporting**: Photo, location, and description-based hazard reports
* **Social Media Integration**: Twitter/X hazard post aggregation from official sources
* **Multi-language Alerts**: SMS and AI voice calls in Tamil, English, Telugu, Hindi
* **AI Helpline**: Interactive voice assistant for hazard updates
* **Admin Dashboard**: Trigger alerts to registered fishermen
* **Weather Integration**: Real-time weather data from IMD, KeaWeather, OpenWeather

## 🏗️ Project Structure

```
SeaSentinel/
├── backend/          # FastAPI backend
│   ├── main.py      # FastAPI application
│   ├── services.py  # Business logic & Twilio integration
│   ├── models.py    # Database models
│   ├── schemas.py   # Pydantic schemas
│   └── requirements.txt
├── frontend/         # React website (PWA)
│   ├── src/
│   │   ├── pages/   # React pages
│   │   ├── components/ # Reusable components
│   │   └── services/ # API services
│   └── package.json
├── mobile/           # React Native app (Expo)
│   ├── src/screens/ # Mobile screens
│   └── app.json
├── Deployment/       # Built frontend for Netlify
├── render.yaml       # Render deployment config
└── README.md
```

## 🚀 Quick Start

### Prerequisites

* Node.js 18+
* Python 3.9+
* Expo CLI
* Twilio account (for SMS/voice)

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Keshav-Giri-2006/SeaSentinel.git
   cd SeaSentinel
   ```

2. **Install dependencies:**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables:**
   ```bash
   cp backend/.env.example backend/.env
   # Add your API keys to backend/.env
   ```

4. **Start development servers:**
   ```bash
   # Start both backend and frontend
   npm run dev
   
   # In another terminal, start mobile app
   npm run mobile
   ```

5. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Mobile: Scan QR code with Expo Go

## 🌐 Deployment

### Option 1: Render (Recommended)

Deploy both backend and frontend to Render:

1. **Backend Deployment:**
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Create new Web Service
   - Connect GitHub repository
   - Use build command: `cd backend && pip install -r requirements.txt`
   - Use start command: `cd backend && python -m uvicorn main:app --host 0.0.0.0 --port $PORT`

2. **Frontend Deployment:**
   - Create new Static Site
   - Connect GitHub repository
   - Use build command: `cd frontend && npm install && npm run build`
   - Set publish directory: `frontend/build`
   - Set environment variable: `REACT_APP_API_URL=https://your-backend-url.onrender.com`

### Option 2: Netlify (Frontend Only)

1. Build the frontend: `npm run build`
2. Deploy the `Deployment` folder to Netlify
3. The app will use mock data for demonstration

### Option 3: One-Click Deploy

Use the `render.yaml` configuration for automatic deployment:

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Blueprint"
3. Connect your GitHub repository
4. Render will automatically detect and use the configuration

## 📱 Mobile App

1. Install Expo Go on your device
2. Run `npm run mobile` in the project directory
3. Scan the QR code with Expo Go
4. The app will connect to your backend automatically

## 🔧 API Endpoints

### Core Endpoints
* `GET /api/hazards` - Get all hazards
* `POST /api/hazards` - Report new hazard
* `GET /api/hazards/{id}` - Get specific hazard

### Alert System
* `POST /api/alerts/sms` - Send SMS alert
* `POST /api/alerts/voice` - Trigger voice call
* `POST /api/admin/broadcast` - Admin broadcast alert

### Social Media
* `GET /api/social-feed` - Get social media hazard posts
* `POST /api/social-feed/refresh` - Refresh social feed

### Weather Integration
* `GET /api/weather/hazards` - Get weather-based hazards
* `GET /api/weather/update-map` - Update map with weather data

### Helpline
* `POST /api/helpline/call` - Handle helpline calls
* `GET /api/helpline/status/{location}` - Get hazard status

## 🛠️ Tech Stack

* **Backend**: FastAPI, SQLite, Twilio, Pydantic
* **Frontend**: React, Tailwind CSS, Framer Motion, Leaflet
* **Mobile**: React Native, Expo, React Native Maps
* **Database**: SQLite (MVP), PostgreSQL (production ready)
* **APIs**: Twilio (SMS/Voice), OpenWeather, IMD, KeaWeather

## 🔐 Environment Variables

### Backend (.env)
```bash
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_number

# Demo Phone Numbers (comma-separated)
DEMO_PHONE_NUMBERS=+919884481027,+919514358090,+919841216968,+919841843705,+919629693006,+916381256178

# Weather API Keys
KEAWEATHER_API_KEY=your_keaweather_api_key
IMD_API_KEY=your_imd_api_key
OPENWEATHER_API_KEY=your_openweather_api_key

# Frontend URL (for CORS)
FRONTEND_URL=https://your-frontend-url.onrender.com
```

### Frontend (.env)
```bash
REACT_APP_API_URL=https://your-backend-url.onrender.com
```

## 📚 Documentation

- [Quick Start Guide](QUICK_START.md)
- [Deployment Guide](RENDER_DEPLOYMENT.md)
- [Project Documentation](SEASENTINEL_PROJECT_DOCUMENTATION.txt)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 👥 About

**SeaSentinel** - SIH 2025 Project

A comprehensive ocean hazard alert system designed to protect coastal communities through real-time monitoring, citizen reporting, and multi-channel communication.

## 🔗 Links

- [Live Demo](https://seasentinel-frontend.onrender.com) (when deployed)
- [API Documentation](https://seasentinel-backend.onrender.com/docs) (when deployed)
- [GitHub Repository](https://github.com/Keshav-Giri-2006/SeaSentinel)

## 📞 Support

For support and questions:
- Create an issue in this repository
- Contact the development team
- Check the documentation files