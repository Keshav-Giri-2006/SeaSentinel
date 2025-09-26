import os
import json
import asyncio
from typing import List, Optional
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from sqlalchemy import desc, func
from twilio.rest import Client
from twilio.twiml.voice_response import VoiceResponse
import requests
from dotenv import load_dotenv
import aiohttp

from models import Hazard, SocialPost, Alert, HelplineCall
from schemas import HazardCreate, HazardResponse, SocialPostResponse, AlertCreate

load_dotenv()

class HazardService:
    def __init__(self):
        self.alert_service = AlertService()
    
    def get_all_hazards(self, db: Session) -> List[HazardResponse]:
        """Get all active hazards"""
        hazards = db.query(Hazard).filter(Hazard.is_active == True).order_by(desc(Hazard.created_at)).all()
        return [HazardResponse.from_orm(hazard) for hazard in hazards]
    
    def get_hazard_by_id(self, hazard_id: int, db: Session) -> Optional[HazardResponse]:
        """Get hazard by ID"""
        hazard = db.query(Hazard).filter(Hazard.id == hazard_id).first()
        return HazardResponse.from_orm(hazard) if hazard else None
    
    async def create_hazard(self, hazard_data: HazardCreate, db: Session) -> HazardResponse:
        """Create new hazard report and trigger immediate alerts"""
        hazard = Hazard(**hazard_data.dict())
        db.add(hazard)
        db.commit()
        db.refresh(hazard)
        
        # Trigger immediate alert for demo
        await self._trigger_immediate_alert(hazard)
        
        return HazardResponse.from_orm(hazard)
    
    async def _trigger_immediate_alert(self, hazard: Hazard):
        """Trigger immediate alert call and SMS to demo numbers when hazard is reported"""
        try:
            # Create alert data for immediate notification
            alert_data = AlertCreate(
                alert_type="both",  # Both SMS and voice
                title=f"URGENT: {hazard.hazard_type.replace('_', ' ').title()} Alert",
                message=f"🚨 EMERGENCY ALERT: {hazard.hazard_type.replace('_', ' ').title()} detected near {hazard.location_name}. Activities like boating, swimming, and fishing are DANGEROUS at this time. Please stay away from the area and inform others. Stay safe! - SeaSentinel",
                hazard_id=hazard.id,
                language="en",
                created_by="System"
            )
            
            # Trigger both SMS and voice call to demo numbers
            await self.alert_service.send_sms_alert(alert_data)
            await self.alert_service.trigger_voice_alert(alert_data)
            
        except Exception as e:
            print(f"Error triggering immediate alert: {e}")
    
    def get_hazard_count(self, db: Session) -> int:
        """Get total hazard count"""
        return db.query(Hazard).count()
    
    def get_recent_hazards(self, db: Session, limit: int = 5) -> List[HazardResponse]:
        """Get recent hazards"""
        hazards = db.query(Hazard).order_by(desc(Hazard.created_at)).limit(limit).all()
        return [HazardResponse.from_orm(hazard) for hazard in hazards]

class AlertService:
    def __init__(self):
        self.twilio_client = Client(
            os.getenv("TWILIO_ACCOUNT_SID"),
            os.getenv("TWILIO_AUTH_TOKEN")
        )
        self.twilio_phone = os.getenv("TWILIO_PHONE_NUMBER")
        self.demo_phones = os.getenv("DEMO_PHONE_NUMBERS", "").split(",")
    
    async def send_sms_alert(self, alert_data: AlertCreate) -> dict:
        """Send SMS alert to demo phone numbers"""
        results = {"sent": [], "failed": []}
        
        # Always include specified demo numbers
        target_phones = ["+919884481027", "+919514358090", "+919841216968", "+919841843705","+919629693006", "+916381256178"]
        
        # Also include other demo numbers if configured
        additional_phones = os.getenv("DEMO_PHONE_NUMBERS", "").split(",")
        additional_phones = [phone.strip() for phone in additional_phones if phone.strip()]
        target_phones.extend(additional_phones)
        
        # Remove duplicates
        target_phones = list(set(target_phones))
        
        # Get message in appropriate language
        message = self._get_localized_message(alert_data.message, alert_data.language)
        
        for phone in target_phones:
            if phone.strip():
                try:
                    message_obj = self.twilio_client.messages.create(
                        body=f"🚨 SeaSentinel Alert: {alert_data.title}\n\n{message}",
                        from_=self.twilio_phone,
                        to=phone.strip()
                    )
                    results["sent"].append({"phone": phone.strip(), "sid": message_obj.sid})
                    print(f"SMS sent successfully to {phone.strip()}: {message_obj.sid}")
                except Exception as e:
                    results["failed"].append({"phone": phone.strip(), "error": str(e)})
                    print(f"Failed to send SMS to {phone.strip()}: {str(e)}")
        
        return results
    
    async def trigger_voice_alert(self, alert_data: AlertCreate) -> dict:
        """Trigger AI voice call with language selection"""
        results = {"initiated": [], "failed": []}
        
        # Always include specified demo numbers
        target_phones = ["+919884481027", "+919514358090", "+919841216968", "+919841843705","+919629693006", "+916381256178"]
        
        # Also include other demo numbers if configured
        additional_phones = os.getenv("DEMO_PHONE_NUMBERS", "").split(",")
        additional_phones = [phone.strip() for phone in additional_phones if phone.strip()]
        target_phones.extend(additional_phones)
        
        # Remove duplicates
        target_phones = list(set(target_phones))
        
        for phone in target_phones:
            if phone.strip():
                try:
                    call = self.twilio_client.calls.create(
                        twiml=self._generate_voice_twiml(alert_data),
                        from_=self.twilio_phone,
                        to=phone.strip()
                    )
                    results["initiated"].append({"phone": phone.strip(), "sid": call.sid})
                except Exception as e:
                    results["failed"].append({"phone": phone.strip(), "error": str(e)})
        
        return results
    
    def _get_localized_message(self, message: str, language: str) -> str:
        """Get localized message based on language"""
        translations = {
            "en": message,
            "ta": f"ஆபத்து கண்டறியப்பட்டது: {message}",
            "te": f"ప్రమాదం గుర్తించబడింది: {message}",
            "hi": f"खतरा पाया गया: {message}"
        }
        return translations.get(language, message)
    
    def _generate_voice_twiml(self, alert_data: AlertCreate) -> str:
        """Generate TwiML for voice call with language selection"""
        response = VoiceResponse()
        
        # Initial greeting with language selection
        response.say("Hello, this is SeaSentinel with an important ocean hazard alert.", voice="alice")
        response.say("For Tamil, press 1. For English, press 2. For Telugu, press 3.", voice="alice")
        
        # Gather user input
        gather = response.gather(num_digits=1, action="/api/helpline/webhook", method="POST")
        
        # If no input, default to English
        response.say("No selection made. Playing alert in English.", voice="alice")
        response.say(f"SeaSentinel Alert: {alert_data.title}. {alert_data.message}", voice="alice")
        response.hangup()
        
        return str(response)
    
    def get_alert_history(self, db: Session) -> List[dict]:
        """Get alert history"""
        alerts = db.query(Alert).order_by(desc(Alert.created_at)).limit(50).all()
        return [{"id": alert.id, "type": alert.alert_type, "title": alert.title, 
                "status": alert.status, "created_at": alert.created_at} for alert in alerts]
    
    def get_active_alert_count(self, db: Session) -> int:
        """Get count of active alerts"""
        return db.query(Alert).filter(Alert.status == "pending").count()

class SocialMediaService:
    def __init__(self):
        # Mock social media data for demo
        self.mock_posts = [
            {
                "id": 1,
                "platform": "twitter",
                "post_id": "imd_cyclone_alert",
                "content": "IMD Cyclone Alert: Rough seas and strong winds expected along TN coast. Fishermen advised not to venture into the sea.",
                "author": "India Meteorological Department",
                "author_handle": "@Indiametdept",
                "profile_image": "https://via.placeholder.com/50",
                "post_url": "https://x.com/Indiametdept",
                "latitude": 13.0827,
                "longitude": 80.2707,
                "location_name": "Chennai, Tamil Nadu",
                "hazard_keywords": "cyclone,rough_seas,wind",
                "sentiment": "negative",
                "is_hazard_related": True,
                "created_at": datetime.now() - timedelta(hours=2),
                "posted_at": datetime.now() - timedelta(hours=2)
            },
            {
                "id": 2,
                "platform": "twitter",
                "post_id": "incois_high_waves",
                "content": "INCOIS High Wave Advisory: High swell waves likely along Maharashtra-Goa-Karnataka coasts. Avoid beach and harbor activities.",
                "author": "INCOIS",
                "author_handle": "@INCOIS_moES",
                "profile_image": "https://via.placeholder.com/50",
                "post_url": "https://x.com/INCOIS_moES",
                "latitude": 19.0760,
                "longitude": 72.8777,
                "location_name": "Mumbai, Maharashtra",
                "hazard_keywords": "high_waves,rough_seas,advisory",
                "sentiment": "negative",
                "is_hazard_related": True,
                "created_at": datetime.now() - timedelta(hours=4),
                "posted_at": datetime.now() - timedelta(hours=4)
            },
            {
                "id": 3,
                "platform": "twitter",
                "post_id": "coast_guard_marine_advisory",
                "content": "Indian Coast Guard Marine Advisory: Thunderstorm activity and gusty winds forecast near Goa coast. Exercise caution.",
                "author": "Indian Coast Guard",
                "author_handle": "@IndiaCoastGuard",
                "profile_image": "https://via.placeholder.com/50",
                "post_url": "https://x.com/IndiaCoastGuard",
                "latitude": 15.2993,
                "longitude": 74.1240,
                "location_name": "Goa",
                "hazard_keywords": "storm,wind,advisory",
                "sentiment": "negative",
                "is_hazard_related": True,
                "created_at": datetime.now() - timedelta(hours=6),
                "posted_at": datetime.now() - timedelta(hours=6)
            }
        ]
    
    async def get_hazard_posts(self) -> List[SocialPostResponse]:
        """Get social media hazard posts"""
        return [SocialPostResponse(**post) for post in self.mock_posts if post["is_hazard_related"]]
    
    async def refresh_feed(self) -> dict:
        """Manually refresh social media feed"""
        # In a real implementation, this would call Twitter API, etc.
        return {"status": "success", "message": "Feed refreshed", "posts_updated": len(self.mock_posts)}
    
    async def get_recent_posts(self, limit: int = 10) -> List[SocialPostResponse]:
        """Get recent social media posts"""
        recent_posts = sorted(self.mock_posts, key=lambda x: x["created_at"], reverse=True)[:limit]
        return [SocialPostResponse(**post) for post in recent_posts]

class HelplineService:
    def __init__(self):
        self.twilio_client = Client(
            os.getenv("TWILIO_ACCOUNT_SID"),
            os.getenv("TWILIO_AUTH_TOKEN")
        )
        self.helpline_phone = os.getenv("HELPLINE_PHONE_NUMBER")
    
    async def handle_incoming_call(self, call_data: dict) -> dict:
        """Handle incoming helpline calls"""
        response = VoiceResponse()
        
        # Welcome message
        response.say("Welcome to SeaSentinel Helpline. For Tamil, press 1. For English, press 2. For Telugu, press 3.", voice="alice")
        
        # Gather language selection
        gather = response.gather(num_digits=1, action="/api/helpline/webhook", method="POST")
        
        # Default response
        response.say("No selection made. Please call back and select your language.", voice="alice")
        response.hangup()
        
        return {"twiml": str(response)}
    
    async def handle_webhook(self, webhook_data: dict) -> dict:
        """Handle Twilio webhook for helpline interactions"""
        response = VoiceResponse()
        digits = webhook_data.get("Digits", "")
        
        if digits == "1":  # Tamil
            response.say("தமிழில் உங்களுக்கு உதவுகிறேன். உங்கள் இருப்பிடத்தை அல்லது பின் குறியீட்டை சொல்லுங்கள்.", voice="alice")
        elif digits == "2":  # English
            response.say("I will help you in English. Please tell me your location or PIN code.", voice="alice")
        elif digits == "3":  # Telugu
            response.say("నేను తెలుగులో మీకు సహాయం చేస్తాను. దయచేసి మీ స్థానం లేదా పిన్ కోడ్ చెప్పండి.", voice="alice")
        else:
            response.say("Invalid selection. Please try again.", voice="alice")
            response.redirect("/api/helpline/call")
            return {"twiml": str(response)}
        
        # Gather location input
        gather = response.gather(input="speech", action="/api/helpline/location", method="POST")
        response.say("Please speak your location or PIN code after the beep.", voice="alice")
        
        return {"twiml": str(response)}
    
    async def get_location_hazards(self, location: str) -> dict:
        """Get hazard status for a specific location"""
        # Mock hazard data based on location
        mock_hazards = {
            "chennai": {
                "location": "Chennai, Tamil Nadu",
                "hazards": [
                    {"type": "rough_seas", "severity": "medium", "description": "Rough seas with 2-3 meter waves"},
                    {"type": "storm", "severity": "low", "description": "Light storm conditions expected"}
                ],
                "recommendation": "Exercise caution while fishing. Avoid deep sea fishing today."
            },
            "mumbai": {
                "location": "Mumbai, Maharashtra", 
                "hazards": [
                    {"type": "oil_spill", "severity": "high", "description": "Oil spill detected near port area"},
                    {"type": "rough_seas", "severity": "low", "description": "Slightly rough conditions"}
                ],
                "recommendation": "Avoid fishing in affected areas. Contact authorities if you spot oil."
            },
            "goa": {
                "location": "Goa",
                "hazards": [],
                "recommendation": "Safe conditions for fishing. Enjoy your day on the water!"
            }
        }
        
        # Simple location matching
        location_lower = location.lower()
        for key, data in mock_hazards.items():
            if key in location_lower:
                return data
        
        # Default response
        return {
            "location": location,
            "hazards": [],
            "recommendation": "No specific hazards reported for this location. Stay safe!"
        }

class WeatherService:
    def __init__(self):
        self.keaweather_api_key = os.getenv("KEAWEATHER_API_KEY")
        self.imd_api_key = os.getenv("IMD_API_KEY")
        self.openweather_api_key = os.getenv("OPENWEATHER_API_KEY")
    
    async def get_weather_hazards(self, latitude: float, longitude: float) -> List[dict]:
        """Get weather-based hazards from multiple sources"""
        hazards = []
        
        try:
            # Get data from multiple weather sources
            keaweather_data = await self._get_keaweather_data(latitude, longitude)
            imd_data = await self._get_imd_data(latitude, longitude)
            openweather_data = await self._get_openweather_data(latitude, longitude)
            
            # Process and combine hazard data
            hazards.extend(self._process_keaweather_hazards(keaweather_data))
            hazards.extend(self._process_imd_hazards(imd_data))
            hazards.extend(self._process_openweather_hazards(openweather_data))
            
        except Exception as e:
            print(f"Error fetching weather data: {e}")
            # Return mock data if APIs fail
            hazards = self._get_mock_weather_hazards(latitude, longitude)
        
        return hazards
    
    async def _get_keaweather_data(self, lat: float, lon: float) -> dict:
        """Fetch data from KeaWeather API"""
        if not self.keaweather_api_key:
            return {}
        
        try:
            async with aiohttp.ClientSession() as session:
                url = f"https://api.keaweather.com/v1/current"
                params = {
                    "lat": lat,
                    "lon": lon,
                    "apikey": self.keaweather_api_key
                }
                async with session.get(url, params=params) as response:
                    if response.status == 200:
                        return await response.json()
        except Exception as e:
            print(f"KeaWeather API error: {e}")
        return {}
    
    async def _get_imd_data(self, lat: float, lon: float) -> dict:
        """Fetch data from IMD (India Meteorological Department) API"""
        if not self.imd_api_key:
            return {}
        
        try:
            async with aiohttp.ClientSession() as session:
                url = f"https://mausam.imd.gov.in/api/current"
                params = {
                    "lat": lat,
                    "lon": lon,
                    "apikey": self.imd_api_key
                }
                async with session.get(url, params=params) as response:
                    if response.status == 200:
                        return await response.json()
        except Exception as e:
            print(f"IMD API error: {e}")
        return {}
    
    async def _get_openweather_data(self, lat: float, lon: float) -> dict:
        """Fetch data from OpenWeatherMap API"""
        if not self.openweather_api_key:
            return {}
        
        try:
            async with aiohttp.ClientSession() as session:
                url = f"https://api.openweathermap.org/data/2.5/weather"
                params = {
                    "lat": lat,
                    "lon": lon,
                    "appid": self.openweather_api_key,
                    "units": "metric"
                }
                async with session.get(url, params=params) as response:
                    if response.status == 200:
                        return await response.json()
        except Exception as e:
            print(f"OpenWeather API error: {e}")
        return {}
    
    def _process_keaweather_hazards(self, data: dict) -> List[dict]:
        """Process KeaWeather data for hazards"""
        hazards = []
        
        if not data:
            return hazards
        
        # Check for high wind speeds
        wind_speed = data.get("wind", {}).get("speed", 0)
        if wind_speed > 15:  # m/s
            hazards.append({
                "type": "rough_seas",
                "severity": "high" if wind_speed > 20 else "medium",
                "description": f"High wind speeds detected: {wind_speed} m/s. Rough sea conditions expected.",
                "source": "KeaWeather"
            })
        
        # Check for storm conditions
        weather_main = data.get("weather", [{}])[0].get("main", "").lower()
        if "storm" in weather_main or "thunderstorm" in weather_main:
            hazards.append({
                "type": "storm",
                "severity": "high",
                "description": f"Storm conditions detected: {weather_main}",
                "source": "KeaWeather"
            })
        
        return hazards
    
    def _process_imd_hazards(self, data: dict) -> List[dict]:
        """Process IMD data for hazards"""
        hazards = []
        
        if not data:
            return hazards
        
        # Check for cyclone warnings
        warnings = data.get("warnings", [])
        for warning in warnings:
            if "cyclone" in warning.get("type", "").lower():
                hazards.append({
                    "type": "cyclone",
                    "severity": "critical",
                    "description": f"Cyclone warning: {warning.get('description', '')}",
                    "source": "IMD"
                })
        
        # Check for heavy rainfall
        rainfall = data.get("rainfall", 0)
        if rainfall > 50:  # mm
            hazards.append({
                "type": "storm",
                "severity": "high" if rainfall > 100 else "medium",
                "description": f"Heavy rainfall warning: {rainfall}mm in last 24 hours",
                "source": "IMD"
            })
        
        return hazards
    
    def _process_openweather_hazards(self, data: dict) -> List[dict]:
        """Process OpenWeatherMap data for hazards"""
        hazards = []
        
        if not data:
            return hazards
        
        # Check for severe weather conditions
        weather_id = data.get("weather", [{}])[0].get("id", 0)
        
        # Thunderstorm conditions (200-299)
        if 200 <= weather_id <= 299:
            severity = "critical" if weather_id in [212, 221] else "high"
            hazards.append({
                "type": "storm",
                "severity": severity,
                "description": "Thunderstorm conditions detected. Avoid water activities.",
                "source": "OpenWeather"
            })
        
        # Check wave height (if available)
        main = data.get("main", {})
        pressure = main.get("pressure", 1013)
        if pressure < 1000:  # Low pressure indicates storm conditions
            hazards.append({
                "type": "rough_seas",
                "severity": "medium",
                "description": f"Low atmospheric pressure detected: {pressure} hPa. Rough sea conditions possible.",
                "source": "OpenWeather"
            })
        
        return hazards
    
    def _get_mock_weather_hazards(self, lat: float, lon: float) -> List[dict]:
        """Return mock weather hazards for demo purposes"""
        import random
        
        mock_hazards = [
            {
                "type": "rough_seas",
                "severity": "medium",
                "description": "Moderate wind speeds detected. Sea conditions may be rough.",
                "source": "Weather Service"
            },
            {
                "type": "storm",
                "severity": "low",
                "description": "Light storm conditions expected in the area.",
                "source": "Weather Service"
            }
        ]
        
        # Return random subset for demo
        return random.sample(mock_hazards, random.randint(0, 2))
