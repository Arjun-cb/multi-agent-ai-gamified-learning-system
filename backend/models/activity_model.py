from pydantic import BaseModel


class ActivityModel(BaseModel):

    time_spent: int
    quizzes_completed: int
    streak_days: int