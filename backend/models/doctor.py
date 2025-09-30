from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class Schedule(BaseModel):
    day: str
    time: str

class Doctor(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    specialty: str
    education: str
    experience: str
    schedule: List[Schedule]
    photo: str
    phone: Optional[str] = ""
    email: Optional[str] = ""
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class DoctorCreate(BaseModel):
    name: str
    specialty: str
    education: str
    experience: str
    schedule: List[Schedule]
    photo: str
    phone: Optional[str] = ""
    email: Optional[str] = ""

class DoctorUpdate(BaseModel):
    name: Optional[str] = None
    specialty: Optional[str] = None
    education: Optional[str] = None
    experience: Optional[str] = None
    schedule: Optional[List[Schedule]] = None
    photo: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    is_active: Optional[bool] = None