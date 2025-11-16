import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', function connection(ws) {

  ws.on('error', console.error);

  /*
  can just send text.. but then we do need user name and potentially other metadata
  */

  wss.clients.forEach((client) => {
    client.send(JSON.stringify({user: "server", text:"Someone joined!"}));
  });

  ws.on('error', console.error);

  ws.on('message', function message(data) {
    console.log('received:'+ data);

    const parse=JSON.parse(data)

    wss.clients.forEach((client) => {
        client.send(JSON.stringify(parse));
      });
  });
});