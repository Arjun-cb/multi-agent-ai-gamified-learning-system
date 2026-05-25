class OptimizationAgent:

    def optimize(self, engagement):

        score = engagement["score"]

        if score < 40:

            strategy = "Increase rewards frequency"

        elif score < 80:

            strategy = "Give medium difficulty challenges"

        else:

            strategy = "Unlock expert mode"

        return {
            "strategy": strategy
        }