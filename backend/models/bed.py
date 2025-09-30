from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class Bed(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    room_number: str
    room_type: str  # 'VIP', 'Kelas I', 'Kelas II', 'Kelas III'
    bed_number: str
    status: str = "available"  # available, occupied, maintenance, cleaning
    patient_name: Optional[str] = ""
    patient_id: Optional[str] = ""
    admission_date: Optional[datetime] = None
    estimated_discharge: Optional[datetime] = None
    price: float
    features: List[str]
    department: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class BedCreate(BaseModel):
    room_number: str
    room_type: str
    bed_number: str
    price: float
    features: List[str]
    department: str

class BedUpdate(BaseModel):
    room_number: Optional[str] = None
    room_type: Optional[str] = None
    bed_number: Optional[str] = None
    status: Optional[str] = None
    patient_name: Optional[str] = None
    patient_id: Optional[str] = None
    admission_date: Optional[datetime] = None
    estimated_discharge: Optional[datetime] = None
    price: Optional[float] = None
    features: Optional[List[str]] = None
    department: Optional[str] = None

class PatientAdmit(BaseModel):
    patient_name: str
    patient_id: str
    admission_date: datetime
    estimated_discharge: Optional[datetime] = None