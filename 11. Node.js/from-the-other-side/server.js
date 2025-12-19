import http from 'node:http'

const server = http.createServer((req, res) => {
    res.setHeader('content-type', 'text/html')
    res.end('<html><h1>The server is working</h1></html>')
})

server.listen(8000, () => console.log(`Connected to server on port 8000`))