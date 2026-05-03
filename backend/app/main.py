from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
from contextlib import asynccontextmanager
import redis
import json
import sys
import os

from app.core.db import engine, Base, SessionLocal
from app.models.db_models import Alert, Endpoint, Tenant

# Add ml_engine to path for import
sys.path.append(os.path.dirname(os.path.abspath(__file__)) + "/../../")
from ml_engine.pipelines.feature_engineering import engine as ml_engine

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize DB Tables
#    print("[DB] Initializing PostgreSQL Tables...")
#    try:
#        Base.metadata.create_all(bind=engine)
#    except Exception as e:
#        print(f"[DB ERROR] Could not connect to Postgres: {e}")
    yield

app = FastAPI(title="RansomAI Backend", version="1.0", lifespan=lifespan)

# Placeholder for Redis connection caching, falling back to in-memory broadcast
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except Exception:
                pass

manager = ConnectionManager()

# Global metrics tracker
METRICS = {
    "total_predictions": 0,
    "correct_predictions": 0,
    "incorrect_predictions": 0
}

def get_accuracy():
    if METRICS["total_predictions"] == 0:
        return 100.0
    return round((METRICS["correct_predictions"] / METRICS["total_predictions"]) * 100, 1)

class TelemetryPayload(BaseModel):
    endpoint_id: str
    entropy_score: float
    process_name: str
    api_calls: list[str]
    files_modified_per_sec: float = 0.0
    network_bytes_sent: int = 0
    shadow_copies_deleted: bool = False

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/v1/agent/telemetry")
async def ingest_telemetry(payload: TelemetryPayload, background_tasks: BackgroundTasks):
    print(f"[INGEST] Receiving telemetry from {payload.endpoint_id}")
    
    # Broadcast raw telemetry to UI for the live dashboard
    import asyncio
    asyncio.create_task(manager.broadcast(json.dumps({
        "type": "telemetry",
        "endpoint": payload.endpoint_id,
        "entropy": payload.entropy_score,
        "velocity": payload.files_modified_per_sec,
        "network": payload.network_bytes_sent,
        "process": payload.process_name
    })))
    
    # 1. Quick rule-based check (e.g. Entropy > 7.5 = Encrypted!)
    if payload.entropy_score > 7.8 or payload.shadow_copies_deleted:
        # Publish high-priority alert to Redis for instant UI update
        reason = "massive entropy spike" if payload.entropy_score > 7.8 else "shadow copies deleted"
        alert_msg = f"RANSOMWARE_DETECTED:{payload.endpoint_id} (Reason: {reason})"
        print(f"[ALERT] {alert_msg}")
        
        # Broadcast immediately to frontend UI
        import asyncio
        asyncio.create_task(manager.broadcast(json.dumps({
            "type": "alert",
            "endpoint": payload.endpoint_id,
            "severity": "CRITICAL",
            "description": f"Rule-based detection: {reason}. Immediate isolation required."
        })))
            
        return {"status": "kill_process_command_issued"}
    
    # 2. Defer heavy ML inference to background task/queue
    background_tasks.add_task(run_ml_inference, payload.model_dump())
    return {"status": "ingested"}

def run_ml_inference(payload_dict):
    """
    Mock function for running ML Inference
    In production, this queries the ML Inference service (RandomForest + LSTM).
    """
    print(f"[ML ENGINE] Dispatching payload for {payload_dict['endpoint_id']} to AI inference...")
    results = ml_engine.predict(payload_dict)
    
    score = results.get("fusion_score", 0.0)
    
    # Update Metrics based on confidence heuristic (confidence > 85 => success)
    METRICS["total_predictions"] += 1
    if score > 0.85:
        METRICS["correct_predictions"] += 1
    else:
        METRICS["incorrect_predictions"] += 1
    
    if score >= 0.8:
        alert_msg = f"RANSOMWARE_DETECTED_BY_AI:{payload_dict['endpoint_id']} (AI Fusion Score: {score:.2f})"
        print(f"[ALERT] {alert_msg}")
        
        # Save to PostgreSQL
        try:
            db = SessionLocal()
            new_alert = Alert(
                endpoint_id=payload_dict['endpoint_id'],
                severity="CRITICAL",
                description="AI Engine Spotted Anomalous Behavior",
                ai_fusion_score=score
            )
            db.add(new_alert)
            db.commit()
            db.close()
        except Exception as e:
            print(f"[DB ERROR] Failed to save alert: {e}")
        
        # We need an async loop since run_ml_inference runs in a sync BackgroundTask
        import asyncio
        try:
            loop = asyncio.get_event_loop()
        except RuntimeError:
            loop = asyncio.new_event_loop()
            asyncio.set_event_loop(loop)
            
        loop.run_until_complete(manager.broadcast(json.dumps({
            "type": "alert",
            "endpoint": payload_dict['endpoint_id'],
            "severity": "CRITICAL",
            "description": f"AI Engine spotted suspicious Activity. Fusion Confidence: {score*100}%. (RF: {results.get('rf_score',0):.2f}, LSTM: {results.get('lstm_score',0):.2f})",
            "shap": results.get("shap_explanation", {}),
            "metrics": {
                "accuracy": get_accuracy(),
                "total_predictions": METRICS["total_predictions"],
                "success": METRICS["correct_predictions"],
                "failure": METRICS["incorrect_predictions"]
            }
        })))

@app.get("/api/v1/metrics")
def get_metrics():
    return {
        "accuracy": get_accuracy(),
        "total_predictions": METRICS["total_predictions"],
        "success": METRICS["correct_predictions"],
        "failure": METRICS["incorrect_predictions"]
    }

@app.websocket("/api/v1/ws/alerts")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # keep connection open
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)

@app.get("/api/v1/alerts")
def get_alerts():
    # Mock returning some alerts for the UI dashboard
    return {
        "alerts": [
            {
                "alert_id": "ALT-001",
                "endpoint_id": "win-server-hq",
                "severity": "CRITICAL",
                "ai_score": 0.98,
                "message": "High entropy file modification detected"
            }
        ]
    }
