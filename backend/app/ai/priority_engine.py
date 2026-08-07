class PriorityEngine:
    """
    AI engine to decide rescue priority of victims.
    """

    def __init__(self):
        self.name = "Victim Priority AI Engine"


    def calculate_priority(self, victim_data: dict):

        severity = victim_data.get("severity", "").lower()
        age = victim_data.get("age", 0)
        injured = victim_data.get("injured", False)

        priority = "Low"

        score = 0

        # Injury based priority
        if injured:
            score += 5

        # Severity based priority
        if severity == "critical":
            score += 5
        elif severity == "serious":
            score += 3
        elif severity == "normal":
            score += 1

        # Age based priority
        if age >= 60 or age <= 5:
            score += 2


        if score >= 8:
            priority = "Emergency"

        elif score >= 5:
            priority = "High"

        elif score >= 2:
            priority = "Medium"


        return {
            "engine": self.name,
            "priority": priority,
            "score": score,
            "victim": victim_data
        }


priority_ai = PriorityEngine()