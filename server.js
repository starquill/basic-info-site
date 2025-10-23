const http = require('http')

const host='localhost'
const port=8080

const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.writeHead(200,{'Content-Type':'text/plain'})
        res.end('Welcome to Home page')
    }
    else if(req.url==='/about'){
        res.writeHead(200,{'Content-Type':'text/plain'})
        res.end('This is About page')
    }
    else if(req.url==='/contact-me'){
        res.writeHead(200,{'Content-Type':'text/plain'})
        res.end('This is Contact page')
    }
    else{
        res.writeHead(404,{'Content-Type':'text/plain'})
        res.end('404 Page not found')
    }
})

server.listen(port,host,()=>{
    console.log(`Server is running on http://${host}:${port}`)
})

