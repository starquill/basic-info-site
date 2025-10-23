const http = require('http')
const fs=require('fs')
const path=require('path')

const host='localhost'
const port=8080

const server=http.createServer((req,res)=>{
    const sendFile= (filePath,contentType,statusCode)=>{
        fs.readFile(filePath,(err,data)=>{
            if(err){
                res.writeHead(500,{'Content-Type':'text/plain'})
                res.req('Server Error-500-Could not read HTML file')
            }
            else{
                res.writeHead(statusCode,{'Content-Type':contentType})
                res.end(data)
            }
        })
    }
    if(req.url==='/'){
        const filePath=path.join(__dirname,'index.html')
        sendFile(filePath,'text/html',200)
    }
    else if(req.url==='/about'){
        const filePath=path.join(__dirname,'about.html')
        sendFile(filePath,'text/html',200)
    }
    else if(req.url==='/contact-me'){
        const filePath=path.join(__dirname,'contact-me.html')
        sendFile(filePath,'text/html',200)
    }
    else{
        const filePath=path.join(__dirname,'404.html')
        sendFile(filePath,'text/html',404)
    }
})

server.listen(port,host,()=>{
    console.log(`Server is running on http://${host}:${port}`)
})

