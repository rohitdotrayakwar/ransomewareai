from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from datetime import datetime
from app.core.db import Base

class Tenant(Base):
    __tablename__ = "tenants"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Endpoint(Base):
    __tablename__ = "endpoints"
    id = Column(String, primary_key=True, index=True)
    tenant_id = Column(Integer, ForeignKey("tenants.id"))
    hostname = Column(String)
    status = Column(String, default="Healthy")

class Alert(Base):
    __tablename__ = "alerts"
    id = Column(Integer, primary_key=True, index=True)
    endpoint_id = Column(String, ForeignKey("endpoints.id"))
    severity = Column(String)
    description = Column(Text)
    ai_fusion_score = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)
    resolved = Column(Integer, default=0) # 0 False, 1 True
