class CommunicationAgent:
    """
    Agent for emergency communication.
    """

    def __init__(self):
        self.name = "Emergency Communication Agent"


    def send_alert(self, message: str):

        return {
            "agent": self.name,
            "alert": message,
            "status": "Alert sent"
        }


communication_agent = CommunicationAgent()