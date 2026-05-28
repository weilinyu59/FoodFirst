import json, os
from typing import Any
from dotenv import load_dotenv
from openai import OpenAI
from app.matcher import fallback_classify

load_dotenv()
SYSTEM_PROMPT = """Classify Food First requests. Return only JSON with keys category, concern, service_category, keywords. Allowed categories: students, gym_people, office_workers, blue_collar_workers, elderly, baby_kids. Allowed concerns: low_energy, brain_fog, hard_to_fall_asleep, stress, digestion_support, muscle_recovery, hydration, immune_support. Allowed services: food_assistance, healthcare, mental_health, housing, student_support, emergency, transportation, general. Do not give medical advice, diagnosis, treatment, or cure claims."""

def _clean(value: Any, allowed: set[str], default: str) -> str:
    return value if isinstance(value,str) and value in allowed else default

def classify_query(query: str) -> dict:
    api_key=os.getenv("OPENAI_API_KEY")
    if not api_key: return fallback_classify(query)
    try:
        client=OpenAI(api_key=api_key)
        response=client.chat.completions.create(model=os.getenv("OPENAI_MODEL","gpt-4o-mini"),messages=[{"role":"system","content":SYSTEM_PROMPT},{"role":"user","content":query}],response_format={"type":"json_object"},temperature=0.1)
        parsed=json.loads(response.choices[0].message.content or "{}")
        fallback=fallback_classify(query)
        return {"category":_clean(parsed.get("category"),{"students","gym_people","office_workers","blue_collar_workers","elderly","baby_kids"},fallback["category"]),"concern":_clean(parsed.get("concern"),{"low_energy","brain_fog","hard_to_fall_asleep","stress","digestion_support","muscle_recovery","hydration","immune_support"},fallback["concern"]),"service_category":_clean(parsed.get("service_category"),{"food_assistance","healthcare","mental_health","housing","student_support","emergency","transportation","general"},fallback["service_category"]),"keywords":parsed.get("keywords") if isinstance(parsed.get("keywords"),list) else fallback["keywords"]}
    except Exception:
        return fallback_classify(query)
