class ChallengeAgent:

    def generate_challenge(self, engagement):

        level = engagement["level"]

        if level == "LOW":

            challenge = "Complete 1 quiz today"

        elif level == "MEDIUM":

            challenge = "Study for 30 minutes"

        else:

            challenge = "Complete advanced AI mission"

        return {
            "challenge": challenge
        }