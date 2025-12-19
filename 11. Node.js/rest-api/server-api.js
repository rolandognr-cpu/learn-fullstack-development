import http from 'node:http'
import { getDataFromDB } from './database/db.js'


const PORT = 8000

// const server = http.createServer((req, res) => {
//     res.write('This is some data \n')
//     res.write('This is some more data \n')
//     res.end('Hello from the server', 'utf8', () => {
//         console.log('response end')
//     })
// })

// server.listen(PORT, () => {
//     console.log(`server running on port: ${PORT}`)
// })

/////////////////////////////////////////////////////////////////////

const server = http.createServer( async (req, res) =>{
    const cars = await getDataFromDB()

    if (req.url === '/api' && req.method === 'GET') {
        res.setHeader('content-type', 'application/json')
        res.statusCode = 200
        res.end(JSON.stringify(cars))
    } else {
        res.setHeader('content-type', 'application/json')
        res.statusCode = 404
        res.end(JSON.stringify({
            error: "Not Found", message: "The requested route does not exist"
        }), )
    }

})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`)
)
