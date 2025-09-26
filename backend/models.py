from sqlalchemy import Column, Integer, String, Float, DateTime, Text, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class Hazard(Base):
    __tablename__ = "hazards"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    hazard_type = Column(String(50), nullable=False)  # cyclone, rough_seas, oil_spill, etc.
    severity = Column(String(20), nullable=False)  # low, medium, high, critical
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    location_name = Column(String(200), nullable=False)
    image_url = Column(String(500), nullable=True)
    reported_by = Column(String(100), nullable=True)
    contact_info = Column(String(100), nullable=True)
    is_verified = Column(Boolean, default=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class SocialPost(Base):
    __tablename__ = "social_posts"
    
    id = Column(Integer, primary_key=True, index=True)
    platform = Column(String(50), nullable=False)  # twitter, facebook, instagram
    post_id = Column(String(100), nullable=False, unique=True)
    content = Column(Text, nullable=False)
    author = Column(String(100), nullable=False)
    author_handle = Column(String(100), nullable=False)
    profile_image = Column(String(500), nullable=True)
    post_url = Column(String(500), nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    location_name = Column(String(200), nullable=True)
    hazard_keywords = Column(Text, nullable=True)  # JSON string of detected keywords
    sentiment = Column(String(20), nullable=True)  # positive, negative, neutral
    is_hazard_related = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    posted_at = Column(DateTime(timezone=True), nullable=True)

class Alert(Base):
    __tablename__ = "alerts"
    
    id = Column(Integer, primary_key=True, index=True)
    alert_type = Column(String(20), nullable=False)  # sms, voice, both
    title = Column(String(200), nullable=False)
    message = Column(Text, nullable=False)
    hazard_id = Column(Integer, ForeignKey("hazards.id"), nullable=True)
    target_phones = Column(Text, nullable=False)  # JSON string of phone numbers
    language = Column(String(10), default="en")  # en, ta, te, hi
    status = Column(String(20), default="pending")  # pending, sent, failed
    sent_count = Column(Integer, default=0)
    failed_count = Column(Integer, default=0)
    created_by = Column(String(100), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    sent_at = Column(DateTime(timezone=True), nullable=True)
    
    # Relationship
    hazard = relationship("Hazard", back_populates="alerts")

# Add relationship to Hazard model
Hazard.alerts = relationship("Alert", back_populates="hazard")

class HelplineCall(Base):
    __tablename__ = "helpline_calls"
    
    id = Column(Integer, primary_key=True, index=True)
    call_sid = Column(String(100), nullable=False, unique=True)
    from_number = Column(String(20), nullable=False)
    to_number = Column(String(20), nullable=False)
    location = Column(String(200), nullable=True)
    language = Column(String(10), nullable=True)
    hazard_info = Column(Text, nullable=True)  # JSON string
    call_duration = Column(Integer, nullable=True)  # in seconds
    status = Column(String(20), default="active")  # active, completed, failed
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)

