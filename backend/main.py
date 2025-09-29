from fastapi import FastAPI, HTTPException, Depends, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
import os
from dotenv import load_dotenv
import uvicorn

from database import get_db, engine, Base
from models import Hazard, SocialPost, Alert
from schemas import HazardCreate, HazardResponse, SocialPostResponse, AlertCreate
from services import HazardService, AlertService, SocialMediaService, HelplineService, WeatherService

# Load environment variables
load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="SeaSentinel API",
    description="Real-time ocean hazard alerts for coastal communities",
    version="1.0.0"
)

# CORS middleware
allowed_origins = [
    "http://localhost:3000",  # Development frontend
    "https://seasentinel-frontend.onrender.com",  # Production frontend
    "https://seasentinel-mvp.netlify.app",  # Netlify deployment
]

# Add any custom origins from environment
if os.environ.get("FRONTEND_URL"):
    allowed_origins.append(os.environ.get("FRONTEND_URL"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for uploaded images
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Initialize services
hazard_service = HazardService()
alert_service = AlertService()
social_service = SocialMediaService()
helpline_service = HelplineService()
weather_service = WeatherService()

@app.get("/")
async def root():
    return {"message": "SeaSentinel API - Ocean Hazard Alert System"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "SeaSentinel API"}

# Hazard endpoints
@app.get("/api/hazards", response_model=list[HazardResponse])
async def get_hazards(db: Session = Depends(get_db)):
    """Get all active hazards"""
    return hazard_service.get_all_hazards(db)

@app.post("/api/hazards", response_model=HazardResponse)
async def create_hazard(
    hazard: HazardCreate,
    db: Session = Depends(get_db)
):
    """Report a new hazard"""
    return await hazard_service.create_hazard(hazard, db)

@app.post("/api/hazards/upload")
async def upload_hazard_image(file: UploadFile = File(...)):
    """Upload hazard image"""
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    filename = f"hazard_{file.filename}"
    file_path = f"uploads/{filename}"
    
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
    
    return {"filename": filename, "url": f"/uploads/{filename}"}

@app.get("/api/hazards/{hazard_id}", response_model=HazardResponse)
async def get_hazard(hazard_id: int, db: Session = Depends(get_db)):
    """Get specific hazard details"""
    hazard = hazard_service.get_hazard_by_id(hazard_id, db)
    if not hazard:
        raise HTTPException(status_code=404, detail="Hazard not found")
    return hazard

# Alert endpoints
@app.post("/api/alerts/sms")
async def send_sms_alert(alert: AlertCreate):
    """Send SMS alert to registered fishermen"""
    try:
        result = await alert_service.send_sms_alert(alert)
        return {"status": "success", "message": "SMS alerts sent", "details": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/alerts/voice")
async def trigger_voice_alert(alert: AlertCreate):
    """Trigger AI voice call with language selection"""
    try:
        result = await alert_service.trigger_voice_alert(alert)
        return {"status": "success", "message": "Voice alerts initiated", "details": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/alerts")
async def get_alert_history(db: Session = Depends(get_db)):
    """Get alert history"""
    return alert_service.get_alert_history(db)

# Social media endpoints
@app.get("/api/social-feed", response_model=list[SocialPostResponse])
async def get_social_feed():
    """Get social media hazard posts"""
    return await social_service.get_hazard_posts()

@app.post("/api/social-feed/refresh")
async def refresh_social_feed():
    """Manually refresh social media feed"""
    return await social_service.refresh_feed()

# Helpline endpoints
@app.post("/api/helpline/call")
async def handle_helpline_call(call_data: dict):
    """Handle incoming helpline calls"""
    return await helpline_service.handle_incoming_call(call_data)

@app.post("/api/helpline/webhook")
async def helpline_webhook(webhook_data: dict):
    """Twilio webhook for helpline interactions"""
    return await helpline_service.handle_webhook(webhook_data)

@app.get("/api/helpline/status/{location}")
async def get_hazard_status(location: str):
    """Get hazard status for a specific location"""
    return await helpline_service.get_location_hazards(location)

# Admin endpoints
@app.get("/api/admin/dashboard")
async def get_admin_dashboard(db: Session = Depends(get_db)):
    """Get admin dashboard data"""
    return {
        "total_hazards": hazard_service.get_hazard_count(db),
        "active_alerts": alert_service.get_active_alert_count(db),
        "recent_reports": hazard_service.get_recent_hazards(db, limit=5),
        "social_posts": await social_service.get_recent_posts(limit=10)
    }

@app.post("/api/admin/broadcast")
async def broadcast_alert(alert: AlertCreate):
    """Admin broadcast alert to all registered users"""
    try:
        sms_result = await alert_service.send_sms_alert(alert)
        voice_result = await alert_service.trigger_voice_alert(alert)
        return {
            "status": "success",
            "sms": sms_result,
            "voice": voice_result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Weather integration endpoints
@app.get("/api/weather/hazards")
async def get_weather_hazards(latitude: float, longitude: float):
    """Get weather-based hazards for a location"""
    try:
        hazards = await weather_service.get_weather_hazards(latitude, longitude)
        return {"hazards": hazards, "location": {"latitude": latitude, "longitude": longitude}}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/weather/update-map")
async def update_map_with_weather():
    """Update map with latest weather data"""
    try:
        # This would typically update the database with weather hazards
        # For now, return a success message
        return {"status": "success", "message": "Map updated with latest weather data"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
