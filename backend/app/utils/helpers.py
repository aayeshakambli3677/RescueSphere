from datetime import datetime


def get_current_time():
    return datetime.utcnow()


def success_response(message, data=None):

    return {
        "status": "success",
        "message": message,
        "data": data
    }


def error_response(message):

    return {
        "status": "error",
        "message": message
    }


def calculate_percentage(value, total):

    if total == 0:
        return 0

    return round((value / total) * 100, 2)