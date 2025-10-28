import { parentPort } from "worker_threads";
import dayjs from "dayjs";

import { mockPrintResult, printResult } from "../services/printerService.js";
import {
  mockReadPulseOximeter,
  readPulseOximeter,
} from "../sensors/pulseOximeter.js";
import {
  mockReadTemperature,
  readTemperature,
} from "../sensors/irTemperature.js";
import { mockWaitForRFID, waitForRFID } from "../sensors/rfidReader.js";

const SIMULATION = process.env.SIMULATION_MODE === "true";

// Placeholder health inference function. Replace with real model invocation.
async function inferHealthStatus(record) {
  // Example simple rule-based fallback (replace with model call)
  const { spo2, heartRate, temp } = record;
  if (spo2 < 90 || temp > 38 || heartRate > 120)
    return { status: "ALERT", score: 0.2 };
  if (spo2 < 95 || temp > 37.5) return { status: "WATCH", score: 0.6 };
  return { status: "NORMAL", score: 0.95 };
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  parentPort.postMessage({
    event: "WORKER_STARTED",
    time: new Date().toISOString(),
  });

  while (running) {
    try {
      parentPort.postMessage({ event: "WAITING_FOR_RFID" });
      const studentId = SIMULATION
        ? await mockWaitForRFID()
        : await waitForRFID();

      parentPort.postMessage({ event: "RFID_DETECTED", studentId });

      // State: enable pulse oximeter, disable temp
      parentPort.postMessage({
        event: "SENSOR_STATE",
        state: { pulse: "ENABLED", temp: "DISABLED" },
      });

      const pulse = SIMULATION
        ? await mockReadPulseOximeter()
        : await readPulseOximeter();
      parentPort.postMessage({ event: "PULSE_READING", data: pulse });

      // switch sensors
      parentPort.postMessage({
        event: "SENSOR_STATE",
        state: { pulse: "DISABLED", temp: "ENABLED" },
      });
      // small pause to let operator place finger away / position for temp
      await sleep(300);

      const temp = SIMULATION
        ? await mockReadTemperature()
        : await readTemperature();
      parentPort.postMessage({ event: "TEMP_READING", data: temp });

      const record = {
        studentId,
        heartRate: pulse.heartRate ?? null,
        spo2: pulse.spo2 ?? null,
        temp: parseFloat(temp.objectTemp) ?? null,
        timestamp: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      };

      // run inference
      parentPort.postMessage({ event: "RUNNING_INFERENCE", record });
      const inference = await inferHealthStatus(record);
      parentPort.postMessage({ event: "INFERENCE_RESULT", inference });

      const final = { ...record, inference };

      // send to main thread to be saved/printed
      parentPort.postMessage({ event: "RECORD_COMPLETE", final });
      console.log(
        `[WORKER] RFID ${studentId} processed at ${record.timestamp}`
      );

      // attempt to print; handle errors internally so worker keeps running
      try {
        SIMULATION ? await mockPrintResult(final) : await printResult(final);
        parentPort.postMessage({ event: "PRINT_SUCCESS" });
      } catch (err) {
        parentPort.postMessage({ event: "PRINT_ERROR", error: String(err) });
      }

      parentPort.postMessage({
        event: "CYCLE_COMPLETE",
        studentId,
        time: new Date().toISOString(),
      });

      // short cooldown before next cycle
      await sleep(500);
    } catch (err) {
      parentPort.postMessage({ event: "WORKER_ERROR", error: String(err) });
      // sleep to avoid busy loop on repeated errors
      await sleep(2000);
    }
  }
}

let running = true;

parentPort.on("message", (msg) => {
  if (msg === "STOP") {
    running = false;
  }
});

run();
