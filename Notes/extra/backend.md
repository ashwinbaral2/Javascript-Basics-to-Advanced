
backend ? server? database 
download node js 
npmjs.com --> packages prebuilt in this site 
can be anything -- published in the site which is open source 
npm i cat-names --- gets you popular cat names for usage
there is readme and code file and everything installed in node_modules
each package doesnt have to be self sufficient can be dependent on other packages

packages are code that are written by other dev but can be used by anyone 
package.json file has dependencies listed for your project
package-lock.json --- self sufficient package maintainer

for initialization: makes package.json--- initialization of nodejs
```terminal
 npm init -y 
```
express package installation 
```
npm -i express
```
```js server.js
const express = require('express')
const app = express()//-- server is created but not started

app.get('/', (req, res)=>{
  console.log("hello javascript")
})
app.get('/about', (req, res)=>{
  console.log("About Page")
})

app.listen(8080)// started the server with port 8080 for now

```

