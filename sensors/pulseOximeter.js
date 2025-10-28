// import MAX30102 from "max30102";

export async function readPulseOximeter({
  samples = 100,
  settleMs = 100,
} = {}) {
  //   // instantiate once in production; for clarity we create per-call here
  //   const sensor = new MAX30102();
  //   await sensor.begin();
  //   // some libraries provide a readSensor convenience method
  //   // we wrap it to return normalized fields
  //   const reading = await sensor.readSensor();
  //   return {
  //     heartRate: reading.heartRate ?? null,
  //     spo2: reading.spo2 ?? null,
  //     raw: reading,
  //   };
}

export async function mockReadPulseOximeter() {
  console.log("[MOCK] Reading pulse oximeter...");
  await new Promise((r) => setTimeout(r, 1500));
  return {
    heartRate: Math.floor(60 + Math.random() * 40), // 60–100 bpm
    spo2: Math.floor(95 + Math.random() * 4), // 95–99%
  };
}
