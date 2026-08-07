from fastapi import WebSocket


active_connections = []



async def connect(websocket: WebSocket):

    await websocket.accept()

    active_connections.append(websocket)



async def disconnect(websocket: WebSocket):

    if websocket in active_connections:
        active_connections.remove(websocket)



async def send_notification(message):

    for connection in active_connections:

        await connection.send_json(
            {
                "message": message
            }
        )



async def broadcast(data):

    for connection in active_connections:

        await connection.send_json(data)