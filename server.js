const http = require('http')
const fs=require('fs')
const path=require('path')

const host='localhost'
const port=8080

const server=http.createServer((req,res)=>{
    const sendFile= (filePath,contentType)=>{
        fs.readFile(filePath,(err,data)=>{
            if(err){
                res.writeHead(500,{'Content-Type':'text/plain'})
                res.req('Server Error-Could not read HTML file')
            }
            else{
                res.writeHead(200,{'Content-Type':contentType})
                res.end(data)
            }
        })
    }
    if(req.url==='/'){
        const filePath=path.join(__dirname,'index.html')
        sendFile(filePath,'text/html')
    }
    else if(req.url==='/about'){
        const filePath=path.join(__dirname,'about.html')
        sendFile(filePath,'text/html')
    }
    else if(req.url==='/contact-me'){
        const filePath=path.join(__dirname,'contact-me.html')
        sendFile(filePath,'text/html')
    }
    else{
        res.writeHead(404,{'Content-Type':'text/plain'})
        res.end('404 Page not found')
    }
})

server.listen(port,host,()=>{
    console.log(`Server is running on http://${host}:${port}`)
})

