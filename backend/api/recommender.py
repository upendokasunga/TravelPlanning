"""
Simple recommender: loads a small JSON dataset and ranks destinations
based on how well they match user preferences.

This is intentionally rule-based and well-commented for beginners.
"""
import json
from pathlib import Path
from math import fabs

DATA_PATH = Path(__file__).parent / "destinations.json"

def load_destinations():
    """Load destinations from the JSON file."""
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

def score_destination(dest, prefs):
    """
    Compute a simple score (higher is better) for a destination `dest`
    given user `prefs`.

    prefs is expected to be a dict with keys:
      - budget: integer
      - travel_type: str (one of tags)
      - season: str
      - tags: list of extra tags the user likes
    """
    score = 0

    # 1) Match travel_type to tags (strong weight)
    if prefs.get("travel_type") and prefs["travel_type"].lower() in [t.lower() for t in dest["tags"]]:
        score += 30

    # 2) Matching additional tags (medium weight)
    pref_tags = [t.lower() for t in prefs.get("tags", [])]
    tag_matches = sum(1 for t in dest["tags"] if t.lower() in pref_tags)
    score += tag_matches * 10

    # 3) Season match (small weight)
    if prefs.get("season") and prefs["season"].lower() == dest.get("best_season", "").lower():
        score += 10

    # 4) Budget closeness: if destination avg cost is close to user's budget, reward
    budget = prefs.get("budget")
    if budget:
        # smaller gap -> higher score. We'll subtract normalized gap.
        gap = abs(dest.get("average_cost", 0) - budget)
        # Normalize gap to a 0-20 scale: gap 0 -> +20, big gap -> 0 or negative
        # We'll use 1000 as a scaling factor (adjustable).
        score += max(0, 20 - (gap / 1000) * 20)

    # 5) A small bonus for popular tags like "culture" or "relax" to break ties
    if "culture" in [t.lower() for t in dest["tags"]]:
        score += 1

    return score

def recommend(prefs, top_n=5):
    """
    Return top_n destinations ranked by score for given preferences.
    prefs: dict
    """
    destinations = load_destinations()
    # compute scores
    scored = []
    for d in destinations:
        s = score_destination(d, prefs)
        scored.append((s, d))
    # sort by score descending
    scored.sort(key=lambda x: x[0], reverse=True)
    # return list of destination dicts, with score included
    return [{"score": round(s, 2), **d} for s, d in scored[:top_n]]
