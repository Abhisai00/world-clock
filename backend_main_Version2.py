from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import pytz
import requests

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CITIES = {
    "delhi": {"country": "India", "city": "Delhi", "tz": "Asia/Kolkata"},
    "newyork": {"country": "USA", "city": "New York", "tz": "America/New_York"},
    "london": {"country": "UK", "city": "London", "tz": "Europe/London"},
}

class TimeResponse(BaseModel):
    country: str
    city: str
    time: str
    day: str

@app.get("/api/time", response_model=TimeResponse)
def get_time(city: str):
    info = CITIES[city.lower()]
    tz = pytz.timezone(info["tz"])
    now = datetime.now(tz)
    return {
        "country": info["country"],
        "city": info["city"],
        "time": now.strftime("%I:%M %p"),
        "day": now.strftime("%A"),
    }

@app.get("/api/compare-times")
def compare_times(city1: str, city2: str):
    info1 = CITIES[city1.lower()]
    info2 = CITIES[city2.lower()]
    tz1 = pytz.timezone(info1["tz"])
    tz2 = pytz.timezone(info2["tz"])
    now = datetime.utcnow()
    offset1 = tz1.utcoffset(now)
    offset2 = tz2.utcoffset(now)
    diff_hours = (offset1 - offset2).total_seconds() / 3600
    return {
        "city1": info1["city"],
        "city2": info2["city"],
        "time_difference_hours": diff_hours,
    }

@app.get("/api/user-location")
def user_location(request: Request):
    ip = request.client.host
    try:
        r = requests.get(f"http://ip-api.com/json/{ip}")
        data = r.json()
        return {
            "country": data.get("country", "India"),
            "city": data.get("city", "Delhi"),
            "tz": data.get("timezone", "Asia/Kolkata"),
        }
    except Exception:
        return {
            "country": "India",
            "city": "Delhi",
            "tz": "Asia/Kolkata",
        }