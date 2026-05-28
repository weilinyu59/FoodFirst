from app.data import FOODS, RESOURCES, TIPS

CATEGORY_KEYWORDS={"students":["student","study","school","exam","college"],"gym_people":["gym","workout","muscle","recovery","training"],"office_workers":["office","desk","computer","work"],"blue_collar_workers":["shift","construction","warehouse","labor","worker"],"elderly":["elderly","older","senior"],"baby_kids":["baby","kid","child","children","family"]}
CONCERN_KEYWORDS={"low_energy":["tired","fatigue","energy","sleepy"],"hard_to_fall_asleep":["sleep","insomnia","night"],"stress":["stress","anxiety","overwhelmed","pressure"],"brain_fog":["brain","focus","fog","concentrate"],"digestion_support":["stomach","digestion","fiber","bloating"],"hydration":["water","hydration","thirsty","dehydrated"],"muscle_recovery":["muscle","recovery","sore","workout"],"immune_support":["immune","cold","sick","vitamin"]}
SERVICE_KEYWORDS={"emergency":["emergency","urgent","911"],"mental_health":["mental","therapy","stress","crisis","counseling"],"food_assistance":["food","meal","grocery","pantry","hungry"],"healthcare":["clinic","doctor","health","medical"],"housing":["housing","shelter","homeless"],"student_support":["student","college","campus","school"],"transportation":["bus","ride","transportation"]}

def _detect(query, mapping, default):
    text=query.lower()
    for label, words in mapping.items():
        if any(word in text for word in words): return label
    return default

def detect_category(query): return _detect(query,CATEGORY_KEYWORDS,"students")
def detect_concern(query): return _detect(query,CONCERN_KEYWORDS,"low_energy")
def detect_service_category(query): return _detect(query,SERVICE_KEYWORDS,"general")
def recommend_foods(category, concern):
    matched=[f for f in FOODS if category in f["categoryTags"] or concern in f["concernTags"]]
    return matched[:6] if matched else FOODS[:6]
def _is_national(resource):
    return resource.get("city") == "United States" or "national" in resource.get("tags", [])


def _query_matches_resource(query, resource):
    text = query.lower()
    pieces = [resource.get("city", ""), resource.get("state", ""), resource.get("name", "")]
    return any(piece and piece.lower() in text for piece in pieces if piece.lower() not in {"ca", "us", "usa", "national", "all states", "united states"})


def match_resources(service_category, query=""):
    category_matches = [r for r in RESOURCES if service_category == "general" or r["category"] == service_category]
    allowed_national_categories = {service_category, "general"}
    if service_category in {"emergency", "mental_health"}:
        allowed_national_categories.add("emergency")
    national = [r for r in RESOURCES if _is_national(r) and (service_category == "general" or r["category"] in allowed_national_categories)]
    local_matches = [r for r in category_matches if not _is_national(r) and _query_matches_resource(query, r)]

    if service_category == "emergency":
        priority = [r for r in RESOURCES if r["category"] == "emergency"]
        return priority + [r for r in national if r not in priority]
    if local_matches:
        return (local_matches + [r for r in national if r not in local_matches])[:10]
    if national:
        return (national + [r for r in category_matches if r not in national])[:10]
    return category_matches[:10] if category_matches else RESOURCES[:10]
def tips_for_concern(concern): return TIPS.get(concern,TIPS["general"])
def fallback_classify(query):
    return {"category":detect_category(query),"concern":detect_concern(query),"service_category":detect_service_category(query),"keywords":[w for w in query.lower().split() if len(w)>2]}




