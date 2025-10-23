const http=require('http')
const porta=process.env.PORT
const servidor=http.createServer((req,res))=>{
  res.writeHead(200,{'Content-Type': 'text/plain'})
  res.write('Cantina')
  res.end()
})

servidor.listen(porta,()=>{console.log('rodando')})