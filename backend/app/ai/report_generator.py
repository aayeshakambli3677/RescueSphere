from datetime import datetime


class ReportGenerator:
    """
    AI module for generating disaster rescue reports.
    """

    def __init__(self):
        self.name = "AI Rescue Report Generator"


    def generate_report(self, rescue_data: dict):

        report = {
            "generator": self.name,
            "created_at": datetime.now(),
            "disaster_type": rescue_data.get("disaster_type", "Unknown"),
            "location": rescue_data.get("location", "Unknown"),
            "victims": rescue_data.get("victims", 0),
            "teams_assigned": rescue_data.get("teams_assigned", 0),
            "status": self.get_status(rescue_data)
        }

        return report


    def get_status(self, data):

        victims = data.get("victims", 0)

        if victims > 50:
            return "Large Scale Emergency"

        elif victims > 10:
            return "Active Rescue Operation"

        return "Normal Rescue Operation"


report_ai = ReportGenerator()