from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import HTMLResponse

app = FastAPI()
lobbies: dict[str, set[WebSocket]] = {}

HTML = """
<!doctype html>
<meta charset="utf-8">
<title>pwichessv0</title>
<h1>pwichessv0: test</h1>
<input id="code" placeholder="Lobby code" value="test">
<button id="join">Join</button>
<button id="balls" disabled>balls</button>
<p id="status">Disconnected</p>
<pre id="messages"></pre>
<script>
    const $ = id => document.getElementById(id);
    let ws;

    $('join').onclick = () => {
        const code = $('code').value.trim();
        if (!code) return;
        $('join').disabled = true;
        const scheme = location.protocol === 'https:' ? 'wss:' : 'ws:';
        ws = new WebSocket(`${scheme}//${location.host}/ws/${encodeURIComponent(code)}`);
        ws.onopen = () => { $('status').textContent = 'Connected'; };
        ws.onmessage = event => {
            $('messages').textContent += event.data + '\\n';
            if (event.data === 'Joined') $('balls').disabled = false;
        };
        ws.onclose = () => {
            $('status').textContent = 'Disconnected';
            $('join').disabled = false;
            $('balls').disabled = true;
        };
    };
    $('balls').onclick = () => {
        if (ws.readyState === WebSocket.OPEN) ws.send('balls');
    };
</script>
"""


@app.get("/", response_class=HTMLResponse)
async def index():
    return HTML


@app.websocket("/ws/{code}")
async def lobby(ws: WebSocket, code: str):
    await ws.accept()
    room = lobbies.setdefault(code, set())
    if len(room) >= 2:
        await ws.send_text("Lobby full")
        await ws.close()
        return

    room.add(ws)
    try:
        await ws.send_text("Joined")
        while True:
            message = await ws.receive_text()
            if message != "balls":
                continue
            for peer in list(room - {ws}):
                try:
                    await peer.send_text(message)
                except (WebSocketDisconnect, RuntimeError, OSError):
                    # The other player may have disconnected during the send.
                    pass
    except WebSocketDisconnect:
        pass
    finally:
        room.discard(ws)
        if not room:
            lobbies.pop(code, None)
