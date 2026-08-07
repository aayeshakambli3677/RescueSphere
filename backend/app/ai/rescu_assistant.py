from datetime import datetime


class RescueAssistant:
    """
    AI assistant for disaster rescue guidance.
    """

    def __init__(self):
        self.name = "RescueSphere AI Assistant"

    def generate_response(self, situation: str):
        situation = situation.lower()

        if "fire" in situation:
            advice = [
                "Move victims away from the fire area.",
                "Call fire rescue team immediately.",
                "Avoid smoke inhalation.",
                "Provide first aid to injured victims."
            ]

        elif "flood" in situation:
            advice = [
                "Move people to higher ground.",
                "Avoid electrical areas.",
                "Provide emergency food and water.",
                "Track missing victims."
            ]

        elif "earthquake" in situation:
            advice = [
                "Check building safety before entering.",
                "Search for trapped victims.",
                "Provide medical assistance.",
                "Create safe evacuation routes."
            ]

        else:
            advice = [
                "Analyze disaster location.",
                "Identify affected people.",
                "Assign rescue teams.",
                "Monitor emergency situation."
            ]

        return {
            "assistant": self.name,
            "time": datetime.now(),
            "situation": situation,
            "recommendations": advice
        }


# Object for using in other files
rescue_ai = RescueAssistant()