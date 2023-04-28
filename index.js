const express = require('express')
const bodyParser = require('body-parser');
const mercury = require('@postlight/mercury-parser')

const app = express()
app.use(bodyParser.json({  }));
const port = 3000

app.get('/', (req, res) => {
    if (req.body.url == null) {
      res.send("Missing URL")
      return;
    }
    mercury.parse(req.body.url)
    .then(result => {
        res.send(result)
    })
    .catch(error => {
      error.failed = true
      res.send(error)
    });
})

app.listen(port, () => {
  console.log(`BionicServer's Javascript Runtime listening on port ${port}`)
})
