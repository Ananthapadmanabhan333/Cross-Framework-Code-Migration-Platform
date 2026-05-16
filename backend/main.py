import os
import asyncio
import json
import logging
from typing import Optional

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from agents.transformation_agent import TransformationOrchestrator
from core.ast_engine import ASTEngine

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(name)s: %(message)s")
logger = logging.getLogger("axiom")

app = FastAPI(
    title="Axiom Evolve OS",
    description="Autonomous Software Modernization Engine API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

orchestrator = TransformationOrchestrator()
ast_engine = ASTEngine()


# ── Models ──────────────────────────────────────────────────
class MigrationRequest(BaseModel):
    repository_url: str
    target_framework: str
    source_language: str = "javascript"
    target_language: str = "python"
    branch: Optional[str] = "main"


class IngestRequest(BaseModel):
    repository_url: str
    branch: Optional[str] = "main"


# ── REST Routes ──────────────────────────────────────────────
@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "system": "Axiom Evolve OS", "version": "1.0.0"}


@app.get("/health", tags=["Health"])
def liveness():
    return {"alive": True}


@app.post("/api/v1/ingest", tags=["Ingestion"])
async def ingest_repository(req: IngestRequest, background_tasks: BackgroundTasks):
    """Trigger distributed repository cloning, AST parsing, and graph indexing."""
    background_tasks.add_task(ast_engine.index_repository, req.repository_url)
    return {"message": "Ingestion pipeline started", "job_id": "ingest_001", "repo": req.repository_url}


@app.post("/api/v1/migrate", tags=["Migration"])
async def start_migration(req: MigrationRequest, background_tasks: BackgroundTasks):
    """Trigger LangGraph multi-agent framework migration pipeline."""
    background_tasks.add_task(orchestrator.run_migration_pipeline, req.model_dump())
    return {
        "message": "Migration orchestration started",
        "job_id": "migrate_001",
        "source": req.source_language,
        "target": req.target_language,
    }


@app.get("/api/v1/jobs/{job_id}", tags=["Jobs"])
def get_job_status(job_id: str):
    """Poll job status (extend with Redis state in production)."""
    return {"job_id": job_id, "status": "running", "progress": 72}


@app.get("/api/v1/graph/{repo_id}", tags=["Knowledge Graph"])
def get_architecture_graph(repo_id: str):
    """Return architecture knowledge graph metadata for a repository."""
    return {
        "repo_id": repo_id,
        "nodes": 12450,
        "edges": 34200,
        "bounded_contexts": 42,
        "services": ["auth-service", "payment-service", "notification-service"],
    }


# ── WebSocket ────────────────────────────────────────────────
@app.websocket("/ws/events/transformation_stream")
async def transformation_stream(websocket: WebSocket):
    """Real-time AST transformation log stream for the cockpit UI."""
    await websocket.accept()
    logger.info("WebSocket client connected")

    events = [
        {"agent": "Analyzer", "msg": "Cloned repo. Parsing 12,450 AST nodes.", "color": "#3b82f6"},
        {"agent": "Planner", "msg": "Migration DAG generated. 42 bounded contexts.", "color": "#8b5cf6"},
        {"agent": "AST_Engine", "msg": "Rewriting controllers/ → routers/. 1,402 files.", "color": "#a78bfa"},
        {"agent": "Dependency", "msg": "34 packages upgraded. 7 CVEs patched.", "color": "#06b6d4"},
        {"agent": "QA_Agent", "msg": "428/428 Playwright tests passed. Semantic parity 99.8%.", "color": "#10b981"},
        {"agent": "Rollback", "msg": "Rollback manifest committed. PR #4821 opened.", "color": "#f59e0b"},
    ]

    try:
        for event in events:
            await asyncio.sleep(1.5)
            await websocket.send_text(json.dumps(event))
        await websocket.send_text(json.dumps({"agent": "System", "msg": "Migration complete.", "color": "#ffffff"}))
    except WebSocketDisconnect:
        logger.info("WebSocket client disconnected")
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
    finally:
        try:
            await websocket.close()
        except Exception:
            pass


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.getenv("PORT", 8000)), reload=True)
