from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Import route modules after loading env
from routes.doctors import router as doctors_router
from routes.appointments import router as appointments_router
from routes.beds import router as beds_router
from routes.services import router as services_router
from routes.hospital_info import router as hospital_info_router
from routes.dashboard import router as dashboard_router

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="RSUD dr Abdul Rivai API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "RSUD dr Abdul Rivai API is running", "version": "1.0.0"}

@api_router.get("/health")
async def health_check():
    try:
        # Test database connection
        await db.command("ping")
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "database": "disconnected", "error": str(e)}

# Include all routers
api_router.include_router(doctors_router)
api_router.include_router(appointments_router)
api_router.include_router(beds_router)
api_router.include_router(services_router)
api_router.include_router(hospital_info_router)
api_router.include_router(dashboard_router)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db_client():
    logger.info("Connecting to MongoDB...")
    # Initialize some sample data if collections are empty
    await initialize_sample_data()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
    logger.info("Disconnected from MongoDB")

async def initialize_sample_data():
    """Initialize sample data if collections are empty"""
    from datetime import datetime
    
    # Sample doctors data
    if await db.doctors.count_documents({}) == 0:
        sample_doctors = [
            {
                "id": "1",
                "name": "dr. Sari Indah, Sp.PD",
                "specialty": "Penyakit Dalam",
                "education": "Universitas Sriwijaya",
                "experience": "15 tahun",
                "schedule": [
                    {"day": "Senin", "time": "08:00 - 12:00"},
                    {"day": "Rabu", "time": "08:00 - 12:00"},
                    {"day": "Jumat", "time": "08:00 - 12:00"}
                ],
                "photo": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
                "phone": "(0735) 324567 ext. 201",
                "email": "sari.indah@rsudabdulrivai.go.id",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "id": "2",
                "name": "dr. Ahmad Bahri, Sp.A",
                "specialty": "Anak",
                "education": "Universitas Padjadjaran",
                "experience": "12 tahun",
                "schedule": [
                    {"day": "Selasa", "time": "08:00 - 12:00"},
                    {"day": "Kamis", "time": "08:00 - 12:00"},
                    {"day": "Sabtu", "time": "08:00 - 11:00"}
                ],
                "photo": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
                "phone": "(0735) 324567 ext. 202",
                "email": "ahmad.bahri@rsudabdulrivai.go.id",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "id": "3",
                "name": "dr. Maya Sari, Sp.OG",
                "specialty": "Kandungan & Kebidanan",
                "education": "Universitas Indonesia",
                "experience": "10 tahun",
                "schedule": [
                    {"day": "Senin", "time": "14:00 - 17:00"},
                    {"day": "Rabu", "time": "14:00 - 17:00"},
                    {"day": "Jumat", "time": "14:00 - 17:00"}
                ],
                "photo": "https://images.unsplash.com/photo-1594824985128-28b919b2a71e?w=400&h=400&fit=crop",
                "phone": "(0735) 324567 ext. 203",
                "email": "maya.sari@rsudabdulrivai.go.id",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            }
        ]
        await db.doctors.insert_many(sample_doctors)
        logger.info("Sample doctors data initialized")
    
    # Sample services data
    if await db.services.count_documents({}) == 0:
        sample_services = [
            {
                "id": "1",
                "category": "Pelayanan Medis Unggulan",
                "name": "IGD 24 Jam",
                "description": "Pelayanan gawat darurat 24 jam dengan tim medis berpengalaman",
                "icon": "activity",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "id": "2",
                "category": "Poliklinik Spesialis",
                "name": "Poli Penyakit Dalam",
                "description": "Konsultasi dan pengobatan penyakit dalam",
                "icon": "heart",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "id": "3",
                "category": "Fasilitas Penunjang",
                "name": "Laboratorium",
                "description": "Pemeriksaan laboratorium lengkap",
                "icon": "flask-conical",
                "is_active": True,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            }
        ]
        await db.services.insert_many(sample_services)
        logger.info("Sample services data initialized")
    
    # Sample beds data
    if await db.beds.count_documents({}) == 0:
        sample_beds = []
        
        # VIP rooms (2 beds each)
        for room in range(101, 106):  # Rooms 101-105
            for bed in range(1, 3):  # Beds 1-2
                sample_beds.append({
                    "id": f"vip_{room}_{bed}",
                    "room_number": str(room),
                    "room_type": "VIP",
                    "bed_number": str(bed),
                    "status": "available",
                    "patient_name": "",
                    "patient_id": "",
                    "admission_date": None,
                    "estimated_discharge": None,
                    "price": 500000,
                    "features": ["AC", "TV", "Kulkas", "Sofa", "Kamar mandi dalam"],
                    "department": "Rawat Inap",
                    "created_at": datetime.utcnow(),
                    "updated_at": datetime.utcnow()
                })
        
        # Kelas I rooms (2 beds each)
        for room in range(201, 211):  # Rooms 201-210
            for bed in range(1, 3):  # Beds 1-2
                sample_beds.append({
                    "id": f"kelas1_{room}_{bed}",
                    "room_number": str(room),
                    "room_type": "Kelas I",
                    "bed_number": str(bed),
                    "status": "available",
                    "patient_name": "",
                    "patient_id": "",
                    "admission_date": None,
                    "estimated_discharge": None,
                    "price": 300000,
                    "features": ["AC", "TV", "Kamar mandi dalam"],
                    "department": "Rawat Inap",
                    "created_at": datetime.utcnow(),
                    "updated_at": datetime.utcnow()
                })
        
        await db.beds.insert_many(sample_beds)
        logger.info(f"Sample beds data initialized: {len(sample_beds)} beds")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)