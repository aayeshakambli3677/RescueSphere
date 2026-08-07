class VictimDetector:
    """
    AI module to detect and analyze victims from rescue data.
    """

    def __init__(self):
        self.name = "AI Victim Detection System"


    def analyze_victim(self, data: dict):

        status = data.get("status", "").lower()
        injuries = data.get("injuries", [])

        risk_level = "Low"

        if status in ["unconscious", "critical"]:
            risk_level = "Emergency"

        elif len(injuries) > 2:
            risk_level = "High"

        elif len(injuries) > 0:
            risk_level = "Medium"


        return {
            "detector": self.name,
            "victim_status": status,
            "injuries_detected": injuries,
            "risk_level": risk_level,
            "message": self.get_message(risk_level)
        }


    def get_message(self, risk_level):

        messages = {
            "Emergency": "Immediate medical rescue required.",
            "High": "Send rescue team quickly.",
            "Medium": "Provide medical support.",
            "Low": "Continue monitoring."
        }

        return messages.get(risk_level)


victim_ai = VictimDetector()