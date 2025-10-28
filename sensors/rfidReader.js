// import Mfrc522 from "mfrc522-rpi";

export async function waitForRFID({ pollInterval = 400 } = {}) {
  //   return new Promise((resolve, reject) => {
  //     try {
  //       const rfid = new Mfrc522();
  //       rfid.initWiringPi(0);
  //       let cancelled = false;
  //       const id = setInterval(() => {
  //         const card = rfid.findCard();
  //         if (!card.status) return;
  //         const uid = rfid.getUid();
  //         if (!uid.status) return;
  //         const cardId = uid.data
  //           .map((b) => b.toString(16).padStart(2, "0"))
  //           .join(":");
  //         clearInterval(id);
  //         cancelled = true;
  //         resolve(cardId);
  //       }, pollInterval);
  //       setTimeout(() => {
  //         if (!cancelled) {
  //           clearInterval(id);
  //           reject(new Error("RFID timeout"));
  //         }
  //       }, 120000);
  //     } catch (err) {
  //       reject(err);
  //     }
  //   });
}

export async function mockWaitForRFID({ pollInterval = 400 } = {}) {
  console.log("[MOCK] Waiting for RFID card...");
  return new Promise((resolve) => {
    setTimeout(() => {
      const fakeCardId = "FA:KE:RF:ID";
      console.log(`[MOCK] Detected card: ${fakeCardId}`);
      resolve(fakeCardId);
    }, 2000);
  });
}
