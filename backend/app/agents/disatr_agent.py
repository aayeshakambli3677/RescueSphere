class DisasterAgent:
    """
    Agent responsible for disaster analysis.
    """

    def __init__(self):
        self.name = "Disaster Analysis Agent"


    def analyze(self, disaster_data: dict):

        severity = disaster_data.get("severity", "Unknown")

        return {
            "agent": self.name,
            "disaster": disaster_data.get("type", "Unknown"),
            "severity": severity,
            "status": "Disaster analyzed"
        }


disaster_agent = DisasterAgent()