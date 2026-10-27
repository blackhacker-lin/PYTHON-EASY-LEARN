from fastapi import APIRouter, HTTPException, Depends
from app.database import get_db
from app.routers.auth_router import get_current_student
import hashlib
from datetime import datetime

router = APIRouter(prefix="/api/certificates", tags=["certificates"])

STAGE_REQUIREMENTS = {
    "Beginner": [1, 2, 3, 4, 5],
    "Intermediate": [6, 7, 8, 9, 10],
    "Advanced": [11, 12, 13, 14],
    "GrandMaster": list(range(1, 16))
}

@router.get("/status")
def get_certificate_status(current_student: dict = Depends(get_current_student)):
    student_id = current_student["id"]
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT level_id FROM level_progress WHERE student_id = ? AND status = 'completed'", (student_id,))
        completed_set = {r["level_id"] for r in cursor.fetchall()}
        
        cursor.execute("SELECT certificate_type, issued_date, verification_hash FROM certificates WHERE student_id = ?", (student_id,))
        awarded_certs = {r["certificate_type"]: dict(r) for r in cursor.fetchall()}
        
    results = {}
    for stage, required_levels in STAGE_REQUIREMENTS.items():
        is_eligible = all(lvl in completed_set for lvl in required_levels)
        cert_info = awarded_certs.get(stage)
        results[stage] = {
            "eligible": is_eligible,
            "required_levels": required_levels,
            "completed_levels": [lvl for lvl in required_levels if lvl in completed_set],
            "issued": cert_info is not None,
            "issued_date": cert_info["issued_date"] if cert_info else None,
            "verification_hash": cert_info["verification_hash"] if cert_info else None
        }
        
    return results

@router.post("/claim/{stage}")
def claim_certificate(stage: str, current_student: dict = Depends(get_current_student)):
    if stage not in STAGE_REQUIREMENTS:
        raise HTTPException(status_code=400, detail="Invalid certificate stage")
        
    student_id = current_student["id"]
    required_levels = STAGE_REQUIREMENTS[stage]
    
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT level_id FROM level_progress WHERE student_id = ? AND status = 'completed'", (student_id,))
        completed_set = {r["level_id"] for r in cursor.fetchall()}
        
        if not all(lvl in completed_set for lvl in required_levels):
            raise HTTPException(status_code=400, detail=f"You haven't completed all required levels for the {stage} certificate yet! Keep questing!")
            
        cursor.execute("SELECT id, issued_date, verification_hash FROM certificates WHERE student_id = ? AND certificate_type = ?", (student_id, stage))
        existing = cursor.fetchone()
        if existing:
            return {
                "message": f"{stage} Certificate already issued!",
                "issued_date": existing["issued_date"],
                "verification_hash": existing["verification_hash"]
            }
            
        now_str = datetime.utcnow().strftime("%B %d, %Y")
        hash_seed = f"pyquest-{student_id}-{stage}-{now_str}"
        v_hash = hashlib.sha256(hash_seed.encode()).hexdigest()[:16].upper()
        
        cursor.execute("""
            INSERT INTO certificates (student_id, certificate_type, issued_date, verification_hash)
            VALUES (?, ?, ?, ?)
        """, (student_id, stage, now_str, v_hash))
        
    return {
        "message": f"Congratulations! You unlocked the {stage} Certificate! 🏆",
        "issued_date": now_str,
        "verification_hash": v_hash
    }
