class ObstacleDetector:
    """
    AI module for detecting obstacles during rescue operations.
    """

    def __init__(self):
        self.name = "AI Obstacle Detection System"


    def detect_obstacles(self, environment_data: dict):

        obstacles = environment_data.get("obstacles", [])

        danger_level = "Safe"

        if len(obstacles) >= 3:
            danger_level = "High Risk"

        elif len(obstacles) > 0:
            danger_level = "Medium Risk"


        return {
            "detector": self.name,
            "obstacles_found": obstacles,
            "total_obstacles": len(obstacles),
            "danger_level": danger_level,
            "recommendation": self.get_recommendation(danger_level)
        }


    def get_recommendation(self, danger_level):

        recommendations = {
            "High Risk": "Stop route and find alternative path.",
            "Medium Risk": "Proceed with caution.",
            "Safe": "Route is clear."
        }

        return recommendations.get(danger_level)


obstacle_ai = ObstacleDetector()