from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class Appointment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    patient_name: str
    patient_phone: str
    patient_email: str
    patient_address: Optional[str] = ""
    birth_date: Optional[str] = ""
    gender: str
    doctor_id: str
    appointment_date: datetime
    time_slot: str
    complaints: Optional[str] = ""
    payment_method: str
    status: str = "pending"  # pending, confirmed, completed, cancelled
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class AppointmentCreate(BaseModel):
    patient_name: str
    patient_phone: str
    patient_email: str
    patient_address: Optional[str] = ""
    birth_date: Optional[str] = ""
    gender: str
    doctor_id: str
    appointment_date: datetime
    time_slot: str
    complaints: Optional[str] = ""
    payment_method: str

class AppointmentUpdate(BaseModel):
    status: Optional[str] = None
    appointment_date: Optional[datetime] = None
    time_slot: Optional[str] = None
    complaints: Optional[str] = None