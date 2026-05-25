from workflow import Workflow

workflow = Workflow()

activity = {
    "time_spent": 50,
    "quizzes_completed": 4,
    "streak_days": 6
}

result = workflow.run(activity)

print(result)