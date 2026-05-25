class RewardAgent:

    def generate_reward(self, engagement):

        level = engagement["level"]

        if level == "HIGH":

            return {
                "badge": "Gold Badge",
                "xp": 100
            }

        elif level == "MEDIUM":

            return {
                "badge": "Silver Badge",
                "xp": 50
            }

        else:

            return {
                "badge": "Bronze Badge",
                "xp": 20
            }