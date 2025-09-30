from fastapi import APIRouter, HTTPException
from typing import List
import sys
sys.path.append('/app/backend')
from models.service import Service, ServiceCreate, ServiceUpdate
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

router = APIRouter(prefix="/services", tags=["services"])

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

@router.get("/", response_model=List[Service])
async def get_services(active_only: bool = True):
    """Get all services"""
    filter_query = {}
    if active_only:
        filter_query["is_active"] = True
    
    services = await db.services.find(filter_query).sort("category", 1).to_list(1000)
    return [Service(**service) for service in services]

@router.get("/grouped")
async def get_services_grouped():
    """Get services grouped by category"""
    pipeline = [
        {"$match": {"is_active": True}},
        {
            "$group": {
                "_id": "$category",
                "items": {
                    "$push": {
                        "id": "$id",
                        "name": "$name",
                        "description": "$description", 
                        "icon": "$icon"
                    }
                }
            }
        },
        {"$sort": {"_id": 1}}
    ]
    
    result = await db.services.aggregate(pipeline).to_list(1000)
    
    # Transform to desired format
    grouped_services = []
    for group in result:
        grouped_services.append({
            "category": group["_id"],
            "items": group["items"]
        })
    
    return grouped_services

@router.get("/{service_id}", response_model=Service)
async def get_service(service_id: str):
    """Get service by ID"""
    service = await db.services.find_one({"id": service_id})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return Service(**service)

@router.post("/", response_model=Service)
async def create_service(service_data: ServiceCreate):
    """Create new service (admin only)"""
    service = Service(**service_data.dict())
    await db.services.insert_one(service.dict())
    return service

@router.put("/{service_id}", response_model=Service)
async def update_service(service_id: str, service_update: ServiceUpdate):
    """Update service (admin only)"""
    # Check if service exists
    existing_service = await db.services.find_one({"id": service_id})
    if not existing_service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    # Update fields
    update_data = {k: v for k, v in service_update.dict().items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await db.services.update_one({"id": service_id}, {"$set": update_data})
    
    # Return updated service
    updated_service = await db.services.find_one({"id": service_id})
    return Service(**updated_service)

@router.delete("/{service_id}")
async def delete_service(service_id: str):
    """Delete service (admin only)"""
    result = await db.services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}