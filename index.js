const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

const SECRET = process.env.LOG_SECRET;

app.post('/logs', (req, res) => {
  if (!SECRET || req.headers['x-api-key'] !== SECRET) {
    return res.status(401).send('Unauthorized');
  }

  const line = JSON.stringify({
    time: new Date().toISOString(),
    source: req.headers['x-source'] || 'unknown',
    data: req.body
  }) + '\n';

  fs.appendFileSync('logs.txt', line, 'utf8');
  res.status(200).send('OK');
});

app.get('/', (req, res) => {
  res.send('Log server running');
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Listening on', port));