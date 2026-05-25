from sqlalchemy import Column, Integer, String

from database import Base


class ActivityRecord(Base):

    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)

    time_spent = Column(Integer)

    quizzes_completed = Column(Integer)

    streak_days = Column(Integer)

    level = Column(String)

    badge = Column(String)

    challenge = Column(String)

    strategy = Column(String)
    xp = Column(Integer)