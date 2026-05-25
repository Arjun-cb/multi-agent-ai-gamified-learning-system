class EngagementAgent:

    def analyze_engagement(self, activity):

        score = (
            activity["time_spent"] * 0.3 +
            activity["quizzes_completed"] * 10 +
            activity["streak_days"] * 5
        )

        if score > 80:
            level = "HIGH"

        elif score > 40:
            level = "MEDIUM"

        else:
            level = "LOW"

        return {
            "score": score,
            "level": level
        }