from typing import List, Optional
from pydantic import BaseModel

class Category(BaseModel):
    id: str; title: str; icon: str; description: str; recommendedConcerns: List[str]; keywords: List[str]
class Problem(BaseModel):
    id: str; title: str; icon: str; description: str; keywords: List[str]
class Food(BaseModel):
    id: str; name: str; imageEmoji: str; categoryTags: List[str]; concernTags: List[str]; description: str; why: str; servingIdea: str; safetyNote: Optional[str]=None
class Resource(BaseModel):
    id: str; name: str; category: str; description: str; address: str; city: str; state: str; phone: str; website: str; hours: str; cost: str; eligibility: str; latitude: float; longitude: float; tags: List[str]
class QueryRequest(BaseModel):
    query: str
class RecommendResponse(BaseModel):
    query: str; detected_category: str; detected_concern: str; recommendations: List[Food]; tips: List[str]; disclaimer: str
class ResourceMatchResponse(BaseModel):
    query: str; detected_service_category: str; resources: List[Resource]; message: str
