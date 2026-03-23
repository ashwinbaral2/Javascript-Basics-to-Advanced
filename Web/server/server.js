
const express = require('express')
const app = express()//-- server is created but not started

app.get('/', (req, res)=>{
  console.log("hello javascript")
})
app.get('/about', (req, res)=>{
  console.log("About Page")
})

app.listen(8080)// started the server with port 8080 for now
