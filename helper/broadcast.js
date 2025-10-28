export function broadcast(wss, payload) {
  const json = JSON.stringify(payload);
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) client.send(json);
  }
}
