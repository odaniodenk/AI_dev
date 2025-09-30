from pydantic import BaseModel, Field
from typing import Dict, Optional
from datetime import datetime

class HospitalInfo(BaseModel):
    id: str = "hospital_info"
    name: str
    tagline: str
    address: str
    phone: str
    emergency: str
    email: str
    website: str
    operational_hours: Dict
    social_media: Dict
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class HospitalInfoUpdate(BaseModel):
    name: Optional[str] = None
    tagline: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    emergency: Optional[str] = None
    email: Optional[str] = None
    website: Optional[str] = None
    operational_hours: Optional[Dict] = None
    social_media: Optional[Dict] = None