from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from workflow import Workflow

from models.activity_model import ActivityModel

from database import engine, SessionLocal

from db_models import Base, ActivityRecord


app = FastAPI()


# =========================
# CORS CONFIGURATION
# =========================

app.add_middleware(
    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# =========================
# DATABASE TABLE CREATION
# =========================

Base.metadata.create_all(bind=engine)


# =========================
# WORKFLOW INITIALIZATION
# =========================

workflow = Workflow()


# =========================
# HOME API
# =========================

@app.get("/")
def home():

    return {
        "message": "Multi-Agent AI Gamified System Running"
    }


# =========================
# ANALYZE API
# =========================

@app.post("/analyze")
def analyze(activity: ActivityModel):

    result = workflow.run(activity.dict())

    db = SessionLocal()

    record = ActivityRecord(

        time_spent=activity.time_spent,

        quizzes_completed=activity.quizzes_completed,

        streak_days=activity.streak_days,

        level=result["result"]["level"],

        badge=result["result"]["badge"],

        challenge=result["result"]["challenge"],

        strategy=result["result"]["strategy"],

         xp=result["result"]["xp"]
    )

    db.add(record)

    db.commit()

    db.refresh(record)

    return result


# =========================
# FETCH ALL RECORDS
# =========================

@app.get("/records")
def get_records():

    db = SessionLocal()

    records = db.query(ActivityRecord).all()

    return records


# =========================
# ANALYTICS API
# =========================

@app.get("/analytics")
def analytics():

    db = SessionLocal()

    records = db.query(ActivityRecord).all()

    total_users = len(records)

    high_engagement = 0

    medium_engagement = 0

    low_engagement = 0

    total_time = 0

    for record in records:

        total_time += record.time_spent

        if record.level == "HIGH":

            high_engagement += 1

        elif record.level == "MEDIUM":

            medium_engagement += 1

        else:

            low_engagement += 1

    average_time = 0

    if total_users > 0:

        average_time = total_time / total_users

    return {

        "total_users": total_users,

        "average_time_spent": average_time,

        "high_engagement_users": high_engagement,

        "medium_engagement_users": medium_engagement,

        "low_engagement_users": low_engagement
    }