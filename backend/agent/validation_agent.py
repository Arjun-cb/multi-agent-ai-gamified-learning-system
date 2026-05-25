class ValidationAgent:

    def validate(self, result):

        checks = {

            "score_exists":
                "score" in result,

            "badge_exists":
                "badge" in result,

            "challenge_exists":
                "challenge" in result,

            "strategy_exists":
                "strategy" in result
        }

        checks["all_valid"] = all(checks.values())

        return checks