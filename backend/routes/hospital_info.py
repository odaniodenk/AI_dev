from fastapi import APIRouter, HTTPException
import sys
sys.path.append('/app/backend')
from models.hospital_info import HospitalInfo, HospitalInfoUpdate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

router = APIRouter(prefix="/hospital-info", tags=["hospital_info"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=HospitalInfo)
async def get_hospital_info():
    """Get hospital information"""
    info = await db.hospital_info.find_one({"id": "hospital_info"})
    if not info:
        # Return default hospital info if not found
        default_info = {
            "id": "hospital_info",
            "name": "RSUD dr Abdul Rivai",
            "tagline": "Melayani Dengan Hati, Mengobati Dengan Ilmu",
            "address": "Jl. Lintas Sumatera KM 7, Martapura, Kabupaten Ogan Komering Ulu Timur",
            "phone": "(0735) 324567",
            "emergency": "119",
            "email": "info@rsudabdulrivai.go.id",
            "website": "www.rsudabdulrivai.go.id",
            "operational_hours": {
                "IGD": "24 Jam Setiap Hari",
                "Rawat Jalan": "Senin - Sabtu: 08:00 - 17:00",
                "Administrasi": "Senin - Jumat: 08:00 - 15:00",
                "Farmasi": "Senin - Sabtu: 07:00 - 20:00",
                "Laboratorium": "Senin - Sabtu: 06:00 - 14:00"
            },
            "social_media": {
                "facebook": "#",
                "instagram": "#", 
                "twitter": "#"
            },
            "updated_at": datetime.utcnow()
        }
        # Create default info in database
        await db.hospital_info.insert_one(default_info)
        return HospitalInfo(**default_info)
    
    return HospitalInfo(**info)

@router.put("/", response_model=HospitalInfo)
async def update_hospital_info(info_update: HospitalInfoUpdate):
    """Update hospital information (admin only)"""
    # Get existing info
    existing_info = await db.hospital_info.find_one({"id": "hospital_info"})
    if not existing_info:
        raise HTTPException(status_code=404, detail="Hospital info not found")
    
    # Update fields
    update_data = {k: v for k, v in info_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await db.hospital_info.update_one({"id": "hospital_info"}, {"$set": update_data})
    
    # Return updated info
    updated_info = await db.hospital_info.find_one({"id": "hospital_info"})
    return HospitalInfo(**updated_info)