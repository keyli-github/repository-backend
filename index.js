require('dotenv').config()

const http = require('http')

function requestController(req, res){
  console.log('Bienvenidos al curso -', req.method, req.url)
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('Hola desde el servidor')
}

const server = http.createServer(requestController)

const PORT = process.env.PORT || 3000

server.listen(PORT, function(){
  console.log('aplicacion corriendo en: ' + PORT)
})
