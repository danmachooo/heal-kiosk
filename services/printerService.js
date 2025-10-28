import ThermalPrinter from "node-thermal-printer";

export async function printResult(final) {
  const printer = new ThermalPrinter.printer({
    type: ThermalPrinter.types.EPSON,
    interface: process.env.PRINTER_INTERFACE || "/dev/ttyUSB0",
  });

  const isConnected = await printer.isPrinterConnected();
  if (!isConnected) throw new Error("Printer not connected");

  printer.alignCenter();
  printer.bold(true);
  printer.println("Student Health Report");
  printer.bold(false);
  printer.drawLine();

  printer.alignLeft();
  printer.println(`ID: ${final.studentId}`);
  printer.println(`Time: ${final.timestamp}`);
  printer.println(`Heart Rate: ${final.heartRate ?? "N/A"} bpm`);
  printer.println(`SpO2: ${final.spo2 ?? "N/A"} %`);
  printer.println(`Temp: ${final.temp ?? "N/A"} °C`);
  printer.println(`Health: ${final.inference?.status ?? "UNKNOWN"}`);
  printer.drawLine();
  printer.println("Thank you");
  printer.cut();

  await printer.execute();
}

export async function mockPrintResult(final) {
  console.log("🖨️ Printing simulated health report...");
  console.log("------------------------------");
  console.log("Student Health Report");
  console.log(`ID: ${final.studentId}`);
  console.log(`Time: ${final.timestamp}`);
  console.log(`Heart Rate: ${final.heartRate} bpm`);
  console.log(`SpO2: ${final.spo2} %`);
  console.log(`Temp: ${final.temp} °C`);
  console.log(`Health: ${final.inference?.status ?? "OK"}`);
  console.log("------------------------------");
}
