// import MLX90614 from "mlx90614";

export async function readTemperature() {
  //   const sensor = new MLX90614();
  //   // sensor.readObjectTempC() may be synchronous depending on package
  //   const objectTemp = sensor.readObjectTempC();
  //   const ambientTemp = sensor.readAmbientTempC();
  //   return {
  //     objectTemp:
  //       typeof objectTemp === "number"
  //         ? objectTemp.toFixed(2)
  //         : String(objectTemp),
  //     ambientTemp:
  //       typeof ambientTemp === "number"
  //         ? ambientTemp.toFixed(2)
  //         : String(ambientTemp),
  //   };
}

export async function mockReadTemperature() {
  console.log("[MOCK] Reading temperature...");
  await new Promise((r) => setTimeout(r, 1000));
  return {
    objectTemp: (36 + Math.random()).toFixed(2),
    ambientTemp: (30 + Math.random()).toFixed(2),
  };
}
