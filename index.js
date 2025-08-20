const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('hello praaaaaactice world')
})

app.listen(3000);