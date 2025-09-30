from fastapi import APIRouter
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime, timedelta

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/stats")
async def get_dashboard_stats():
    """Get dashboard statistics (admin only)"""
    # Get current date
    today = datetime.now()
    week_ago = today - timedelta(days=7)
    month_ago = today - timedelta(days=30)
    
    # Total counts
    total_doctors = await db.doctors.count_documents({"is_active": True})
    total_services = await db.services.count_documents({"is_active": True})
    total_beds = await db.beds.count_documents({})
    
    # Appointments statistics
    total_appointments = await db.appointments.count_documents({})
    pending_appointments = await db.appointments.count_documents({"status": "pending"})
    confirmed_appointments = await db.appointments.count_documents({"status": "confirmed"})
    
    # Today's appointments
    today_start = today.replace(hour=0, minute=0, second=0, microsecond=0)
    today_end = today.replace(hour=23, minute=59, second=59, microsecond=999999)
    
    todays_appointments = await db.appointments.count_documents({
        "appointment_date": {"$gte": today_start, "$lte": today_end}
    })
    
    # This week's appointments
    week_appointments = await db.appointments.count_documents({
        "appointment_date": {"$gte": week_ago}
    })
    
    # Bed occupancy
    occupied_beds = await db.beds.count_documents({"status": "occupied"})
    available_beds = await db.beds.count_documents({"status": "available"})
    maintenance_beds = await db.beds.count_documents({"status": "maintenance"})
    
    occupancy_rate = (occupied_beds / total_beds * 100) if total_beds > 0 else 0
    
    return {
        "overview": {
            "total_doctors": total_doctors,
            "total_services": total_services,
            "total_beds": total_beds,
            "total_appointments": total_appointments
        },
        "appointments": {
            "total": total_appointments,
            "pending": pending_appointments,
            "confirmed": confirmed_appointments,
            "today": todays_appointments,
            "this_week": week_appointments
        },
        "beds": {
            "total": total_beds,
            "occupied": occupied_beds,
            "available": available_beds,
            "maintenance": maintenance_beds,
            "occupancy_rate": round(occupancy_rate, 2)
        }
    }

@router.get("/appointments")
async def get_appointment_analytics():
    """Get appointment analytics (admin only)"""
    # Appointments by status
    status_pipeline = [
        {"$group": {"_id": "$status", "count": {"$sum": 1}}}
    ]
    status_result = await db.appointments.aggregate(status_pipeline).to_list(1000)
    
    # Appointments by doctor
    doctor_pipeline = [
        {"$group": {"_id": "$doctor_id", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}},
        {"$limit": 10}
    ]
    doctor_result = await db.appointments.aggregate(doctor_pipeline).to_list(1000)
    
    # Get doctor names for the result
    doctor_analytics = []
    for item in doctor_result:
        doctor = await db.doctors.find_one({"id": item["_id"]})
        doctor_analytics.append({
            "doctor_id": item["_id"],
            "doctor_name": doctor["name"] if doctor else "Unknown",
            "appointment_count": item["count"]
        })
    
    # Appointments by payment method
    payment_pipeline = [
        {"$group": {"_id": "$payment_method", "count": {"$sum": 1}}}
    ]
    payment_result = await db.appointments.aggregate(payment_pipeline).to_list(1000)
    
    return {
        "by_status": status_result,
        "by_doctor": doctor_analytics,
        "by_payment_method": payment_result
    }

@router.get("/beds")
async def get_bed_analytics():
    """Get bed occupancy analytics (admin only)"""
    # Beds by room type and status
    room_type_pipeline = [
        {
            "$group": {
                "_id": {
                    "room_type": "$room_type",
                    "status": "$status"
                },
                "count": {"$sum": 1}
            }
        }
    ]
    room_type_result = await db.beds.aggregate(room_type_pipeline).to_list(1000)
    
    # Beds by department
    department_pipeline = [
        {"$group": {"_id": "$department", "count": {"$sum": 1}}}
    ]
    department_result = await db.beds.aggregate(department_pipeline).to_list(1000)
    
    # Current occupancy trend (simplified - in real app, you'd track historical data)
    total_beds = await db.beds.count_documents({})
    occupied_beds = await db.beds.count_documents({"status": "occupied"})
    occupancy_rate = (occupied_beds / total_beds * 100) if total_beds > 0 else 0
    
    return {
        "by_room_type_and_status": room_type_result,
        "by_department": department_result,
        "current_occupancy": {
            "total_beds": total_beds,
            "occupied_beds": occupied_beds,
            "occupancy_rate": round(occupancy_rate, 2)
        }
    }