import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendResponse } from './sendResponse.js'
import { endpoint } from './endpoint.js'


const PORT = 8000

const server = http.createServer( async (req, res) =>{
    const cars = await getDataFromDB()

    if (req.url === '/api' && req.method === 'GET') {
        sendResponse(res, 200, cars)
    }

    endpoint(req, res, cars, '/api/make', 'GET')

    endpoint(req, res, cars, '/api/model', 'GET')
    
    try {
        sendResponse(res,
            404,
            {error: "Not Found", message: "The requested route does not exist"}
        )
    } catch (error) {
        
    }
})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`))

