import os
import json
from typing import Dict, List, Optional, Any

_CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
_MANUALS_FILE = os.path.join(_CURRENT_DIR, "all_manuals.json")

_CACHED_MANUALS: Optional[Dict[str, Any]] = None

def _load_manuals() -> Dict[str, Any]:
    global _CACHED_MANUALS
    if _CACHED_MANUALS is None:
        if os.path.exists(_MANUALS_FILE):
            with open(_MANUALS_FILE, "r", encoding="utf-8") as f:
                _CACHED_MANUALS = json.load(f)
        else:
            _CACHED_MANUALS = {}
    return _CACHED_MANUALS

def get_lesson_manual(lesson_id: str) -> Optional[Dict[str, Any]]:
    """Retrieve the dedicated, 18-section teaching manual for a specific lesson ID (e.g. '1-1')."""
    manuals = _load_manuals()
    # Normalize ID: "1.1" -> "1-1"
    clean_id = lesson_id.replace(".", "-").strip()
    return manuals.get(clean_id)

def get_all_manual_summaries() -> List[Dict[str, Any]]:
    """Retrieve metadata index of all available lesson manuals for fast search and navigation."""
    manuals = _load_manuals()
    summaries = []
    for lid, m in manuals.items():
        summaries.append({
            "lesson_id": lid,
            "level_id": m.get("level_id"),
            "level_title": m.get("level_title"),
            "lesson_title": m.get("lesson_title"),
            "topic": m.get("topic"),
            "estimated_duration_minutes": m.get("estimated_duration_minutes", 15),
            "is_complete": m.get("is_complete", True),
            "learning_objectives_count": len(m.get("learning_objectives", [])),
            "examples_count": len(m.get("progressive_examples", []))
        })
    # Sort by level_id then lesson index
    def sort_key(item):
        try:
            parts = item["lesson_id"].split("-")
            return (int(parts[0]), int(parts[1]))
        except Exception:
            return (999, 999)
    return sorted(summaries, key=sort_key)

def get_level_manuals(level_id: int) -> List[Dict[str, Any]]:
    """Retrieve full manuals for all lessons in a given level."""
    manuals = _load_manuals()
    return [m for m in manuals.values() if m.get("level_id") == level_id]

def get_curriculum_coverage() -> Dict[str, Any]:
    """Calculate the exact coverage statistics across all 15 levels and 75 lessons."""
    manuals = _load_manuals()
    total_lessons = 75
    complete_count = sum(1 for m in manuals.values() if m.get("is_complete") is True)
    
    level_breakdown = {}
    for lvl in range(1, 16):
        level_manuals = [m for m in manuals.values() if m.get("level_id") == lvl]
        level_breakdown[lvl] = {
            "level_id": lvl,
            "manuals_count": len(level_manuals),
            "lessons_present": [m["lesson_id"] for m in level_manuals],
            "all_complete": len(level_manuals) == 5
        }

    return {
        "total_curriculum_lessons": total_lessons,
        "complete_manuals_count": complete_count,
        "incomplete_manuals_count": total_lessons - complete_count,
        "coverage_percentage": round((complete_count / total_lessons) * 100, 1),
        "level_breakdown": level_breakdown
    }
