// workerManager.js
import { Worker } from "worker_threads";
import { broadcast } from "./websocket.js";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export function startWorker() {
  const worker = new Worker(
    new URL("./workers/sensorWorker.js", import.meta.url)
  );
  let lastBroadcast = 0;
  worker.on("message", (msg) => {
    const now = Date.now();
    if (now - lastBroadcast > 500) {
      console.log("Message from worker:", msg);
      broadcast({ type: "SENSOR_EVENT", payload: msg });
      lastBroadcast = now;
    }
  });

  worker.on("error", (err) => console.error("Worker error:", err));
  worker.on("exit", (code) => console.log("Worker exited with code", code));

  return worker;
}
