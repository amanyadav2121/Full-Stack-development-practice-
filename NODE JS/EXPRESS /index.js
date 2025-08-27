const express = require('express')
const app = express()

app.get('/', function (req, res) {
  res.send('Hello World')
})
app.get('/about', function (req, res) {
    res.send('aman yadav')
  })
  app.get('/project', function (req, res) {
    res.send('Hello project')
  })
  app.get('/data', function (req, res) {
    res.send('Hello data')
  })

app.listen(4000)