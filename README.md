# SeaSentinel MVP

A full-stack platform providing real-time ocean hazard alerts to coastal communities, especially fishermen and their families.

## Features

- 🌊 **Live Hazard Map**: Real-time visualization of ocean hazards
- 📱 **Citizen Reporting**: Photo, location, and description-based hazard reports
- 📢 **Social Media Integration**: Twitter/X hazard post aggregation
- 🚨 **Multi-language Alerts**: SMS and AI voice calls in Tamil, English, Telugu
- 📞 **AI Helpline**: Interactive voice assistant for hazard updates
- 👨‍💼 **Admin Dashboard**: Trigger alerts to registered fishermen

## Project Structure

```
SeaSentinel/
├── backend/          # FastAPI backend
├── frontend/         # React website (PWA)
├── mobile/           # React Native app (Expo)
├── docs/            # Documentation
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.9+
- Expo CLI
- Twilio account (for SMS/voice)

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm run install-all
   ```

2. **Set up environment variables:**
   ```bash
   cp backend/.env.example backend/.env
   # Add your API keys to backend/.env
   ```

3. **Start development servers:**
   ```bash
   # Start both backend and frontend
   npm run dev
   
   # In another terminal, start mobile app
   npm run mobile
   ```

### Deployment

#### Website (Netlify)
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `frontend/dist` folder to Netlify

#### Mobile App
1. Install Expo Go app on your device
2. Run `npm run mobile` and scan the QR code

#### Backend
Deploy to any Python hosting service (Heroku, Railway, etc.)

## API Endpoints

- `GET /api/hazards` - Get all hazards
- `POST /api/hazards` - Report new hazard
- `POST /api/alerts/sms` - Send SMS alert
- `POST /api/alerts/voice` - Trigger voice call
- `GET /api/social-feed` - Get social media hazard posts
- `POST /api/helpline` - Handle helpline calls

## Tech Stack

- **Backend**: FastAPI, SQLite, Twilio
- **Frontend**: React, Tailwind CSS, Framer Motion, Leaflet
- **Mobile**: React Native, Expo
- **Database**: SQLite (MVP), Firebase (production ready)

## Environment Variables

See `backend/.env.example` for required API keys.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details.

