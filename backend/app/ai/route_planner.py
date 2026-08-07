class RoutePlanner:
    """
    AI module for planning rescue routes.
    """

    def __init__(self):
        self.name = "AI Rescue Route Planner"


    def create_route(self, rescue_data: dict):

        location = rescue_data.get("location", "Unknown")
        blocked_roads = rescue_data.get("blocked_roads", [])

        route_status = "Safe Route Available"

        if len(blocked_roads) > 0:
            route_status = "Alternative Route Required"


        return {
            "planner": self.name,
            "location": location,
            "blocked_roads": blocked_roads,
            "route_status": route_status,
            "recommended_route": self.generate_route(blocked_roads)
        }


    def generate_route(self, blocked_roads):

        if blocked_roads:
            return "Use nearest safe path avoiding blocked areas."

        return "Use direct rescue path."


route_ai = RoutePlanner()