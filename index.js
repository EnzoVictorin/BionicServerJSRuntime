import { WebSocketServer } from 'ws';
import Parser from '@postlight/parser';

const port = 3000
const wss = new WebSocketServer({ port: port });

wss.on('connection', function connection(ws, req) {
  const ip = req.socket.remoteAddress;
  console.log(`Client ${ip} connected`)

  ws.on('error', console.error);

  ws.on('close', function(code, reason) {
    console.log(`Connection closed with ${ip}, ${code}/${reason}`)
  })

  ws.on('message', function message(data) {
    let parsed = JSON.parse(data)
    console.log('Received URL: %s', parsed.url)
    if (parsed.url == null) {
      ws.send("Invalid request Missing URL!")
      console.error("Invalid request: Missing URL")
      return
    }
    Parser.parse(parsed.url)
     .then(result => {
      result.failed = false
      console.log('Completed %s', parsed.url)
      let stringified = JSON.stringify(result)
      ws.send(stringified)
     })
     .catch(error => {
       error.failed = true
       console.log('failed %s', error)
       let stringified = JSON.stringify(error)
       ws.send(stringified)
    });
  });

});

console.log(`BionicServer's Javascript Runtime listening on port ${port}`)