const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(morgan('dev'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/static', express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;

const PP_USERNAME = 'admin';
const PP_PASSWORD = '71urlkufpsdnlkadsf';
const FLAG_POST = 'eycc{o1h0xDracula5jp}';

app.get('/', (req, res) => {
  res.type('html').send(`
    <html>
    <head>
      <title>POST Practice</title>
      <link rel="stylesheet" href="/static/common/style.css">
    </head>
    <body>
      <div class="container">
        <h1>POST Practice</h1>
        <p>Can you send the right credentials <b>via POST</b> to retrieve the flag?</p>
        <!-- TODO: remove before production
             username: ${PP_USERNAME}
             password: ${PP_PASSWORD}
        -->
             </div>
    </body>
    </html>
  `);
});

app.post('/', (req, res) => {
  const { username, password } = req.body || {};
  if (username === PP_USERNAME && password === PP_PASSWORD) {
    return res.type('html').send(`<h1>${FLAG_POST}</h1>`);
  }
  return res.type('html').send(`<p>Wrong creds.</p>`);
});

app.use((req, res) => {
  res.status(404).type('html').send(`
    <html><body><h2>404</h2><p>Try <a href="/">home</a>.</p></body></html>
  `);
});

app.listen(PORT, () => {
  console.log(`mini-web-ctf listening on http://localhost:${PORT}`);
});
