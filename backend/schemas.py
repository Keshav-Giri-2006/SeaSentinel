from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class HazardBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1)
    hazard_type: str = Field(..., pattern="^(cyclone|rough_seas|oil_spill|tsunami|storm|other)$")
    severity: str = Field(..., pattern="^(low|medium|high|critical)$")
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    location_name: str = Field(..., min_length=1, max_length=200)
    reported_by: Optional[str] = Field(None, max_length=100)
    contact_info: Optional[str] = Field(None, max_length=100)

class HazardCreate(HazardBase):
    image_url: Optional[str] = None

class HazardResponse(HazardBase):
    id: int
    image_url: Optional[str]
    is_verified: bool
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime]
    
    class Config:
        from_attributes = True

class SocialPostResponse(BaseModel):
    id: int
    platform: str
    post_id: str
    content: str
    author: str
    author_handle: str
    profile_image: Optional[str]
    post_url: str
    latitude: Optional[float]
    longitude: Optional[float]
    location_name: Optional[str]
    hazard_keywords: Optional[str]
    sentiment: Optional[str]
    is_hazard_related: bool
    created_at: datetime
    posted_at: Optional[datetime]
    
    class Config:
        from_attributes = True

class AlertCreate(BaseModel):
    alert_type: str = Field(..., pattern="^(sms|voice|both)$")
    title: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=1)
    hazard_id: Optional[int] = None
    language: str = Field("en", pattern="^(en|ta|te|hi)$")
    created_by: str = Field(..., min_length=1, max_length=100)

class AlertResponse(BaseModel):
    id: int
    alert_type: str
    title: str
    message: str
    hazard_id: Optional[int]
    target_phones: str
    language: str
    status: str
    sent_count: int
    failed_count: int
    created_by: str
    created_at: datetime
    sent_at: Optional[datetime]
    
    class Config:
        from_attributes = True

class HelplineCallResponse(BaseModel):
    id: int
    call_sid: str
    from_number: str
    to_number: str
    location: Optional[str]
    language: Optional[str]
    hazard_info: Optional[str]
    call_duration: Optional[int]
    status: str
    created_at: datetime
    completed_at: Optional[datetime]
    
    class Config:
        from_attributes = True

class AdminDashboardResponse(BaseModel):
    total_hazards: int
    active_alerts: int
    recent_reports: List[HazardResponse]
    social_posts: List[SocialPostResponse]
