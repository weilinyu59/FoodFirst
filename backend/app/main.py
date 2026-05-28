import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.ai_service import classify_query
from app.data import CATEGORIES, DISCLAIMER, FOODS, PROBLEMS, RESOURCE_MESSAGE, RESOURCES
from app.matcher import match_resources, recommend_foods, tips_for_concern
from app.models import QueryRequest, RecommendResponse, ResourceMatchResponse

load_dotenv()
app=FastAPI(title="Food First API",description="General wellness recommendations and sample community resource matching.",version="1.0.0")
origins=["http://localhost:5173","http://127.0.0.1:5173"]
if os.getenv("FRONTEND_URL") and os.getenv("FRONTEND_URL") not in origins: origins.append(os.getenv("FRONTEND_URL"))
app.add_middleware(CORSMiddleware,allow_origins=origins,allow_credentials=True,allow_methods=["*"],allow_headers=["*"])

@app.get("/health")
def health(): return {"status":"ok","message":"Food First API is running"}
@app.get("/api/categories")
def get_categories(): return CATEGORIES
@app.get("/api/problems")
def get_problems(): return PROBLEMS
@app.get("/api/foods")
def get_foods(): return FOODS
@app.post("/api/recommend", response_model=RecommendResponse)
def recommend(payload: QueryRequest):
    c=classify_query(payload.query); category=c["category"]; concern=c["concern"]
    return {"query":payload.query,"detected_category":category,"detected_concern":concern,"recommendations":recommend_foods(category,concern),"tips":tips_for_concern(concern),"disclaimer":DISCLAIMER}
@app.get("/api/resources")
def get_resources(): return RESOURCES
@app.post("/api/resources/match", response_model=ResourceMatchResponse)
def resources_match(payload: QueryRequest):
    service=classify_query(payload.query)["service_category"]
    return {"query":payload.query,"detected_service_category":service,"resources":match_resources(service, payload.query),"message":RESOURCE_MESSAGE}

