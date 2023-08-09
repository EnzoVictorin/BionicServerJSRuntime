import { WebSocketServer } from 'ws';
import Parser from '@postlight/parser';

const port = 3000
const wss = new WebSocketServer({ port: port, host: '0.0.0.0' });

wss.on('connection', function connection(ws, req) {
  ws.on('message', function message(data) {
    let parsed = JSON.parse(data)
    Parser.parse(parsed.url, {
      html: parsed.htmlString
    }).then(result => {
      result.failed = false
      result.url = parsed.url
      let stringified = JSON.stringify(result)
      ws.send(stringified)
    })
    .catch(error => {
      error.failed = true
      error.url = parsed.url
      let stringified = JSON.stringify(error)
      ws.send(stringified)
    });
  });

  ws.on('close', function close() {
    log(`Client ${req.socket.remoteAddress} disconnected`)
  })

  log(`Client ${req.socket.remoteAddress} connected`)
});

function log(message) {
  console.log(`[ ${Date.now()} ] ${message}`)
}


log(`BionicServer's Javascript Runtime listening on port ${port}`)
