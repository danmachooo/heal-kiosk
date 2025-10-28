// server.js
import http from "http";
import app from "./app.js";
import { initWebSocket } from "./websocket.js";
import { startWorker } from "./workerManager.js";
import "dotenv/config";
const server = http.createServer(app);

// Initialize WebSocket
initWebSocket(server);

// Start background worker
startWorker();

const PORT = process.env.PORT || 3000;
server.listen(PORT, () =>
  console.log(`Server + WebSocket listening on port ${PORT}`)
);
