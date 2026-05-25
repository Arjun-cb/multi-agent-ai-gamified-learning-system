from agent.engagement_agent import EngagementAgent
from agent.reward_agent import RewardAgent
from agent.challenge_agent import ChallengeAgent
from agent.optimization_agent import OptimizationAgent
from agent.validation_agent import ValidationAgent


class Workflow:

    def run(self, activity):

        engagement_agent = EngagementAgent()
        reward_agent = RewardAgent()
        challenge_agent = ChallengeAgent()
        optimization_agent = OptimizationAgent()
        validation_agent = ValidationAgent()

        # Step 1
        engagement = engagement_agent.analyze_engagement(activity)

        # Step 2
        reward = reward_agent.generate_reward(engagement)

        # Step 3
        challenge = challenge_agent.generate_challenge(engagement)

        # Step 4
        optimization = optimization_agent.optimize(engagement)

        # Merge all outputs
        final_result = {
            **engagement,
            **reward,
            **challenge,
            **optimization
        }

        # Step 5
        validation = validation_agent.validate(final_result)

        return {
            "result": final_result,
            "validation": validation
        }