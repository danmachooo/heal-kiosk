import { WebSocketServer } from "ws";

let wss;

export function initWebSocket(server) {
  wss = new WebSocketServer({ server });

  wss.on("connection", (ws) => {
    console.log("Frontend connected via WebSocket");
    ws.send(
      JSON.stringify({ type: "WELCOME", payload: "Connected to IoT station" })
    );
  });

  return wss;
}

export function broadcast(payload) {
  if (!wss) return;
  const json = JSON.stringify(payload);
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) client.send(json);
  }
}
