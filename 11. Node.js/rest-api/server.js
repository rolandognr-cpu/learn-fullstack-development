import http from 'node:http'
import { getDataFromDB } from './database/db.js'
import { sendResponse } from './sendResponse.js'
import { getDataByPathParams } from './getDataByPathParams.js'
import { getDataByQueryParams } from './getDataByQueryParams.js'


const PORT = 8000

const server = http.createServer( async (req, res) =>{
    const cars = await getDataFromDB()
    const urlObj = new URL(req.url, `http://${req.headers.host}`)
    const queryObj = Object.fromEntries(urlObj.searchParams)

    if (urlObj.pathname === '/api' && req.method === 'GET') {
        let filteredVehicles = getDataByQueryParams(cars, queryObj)

        sendResponse(res, 200, filteredVehicles)
    }

    getDataByPathParams(req, res, cars, '/api/make', 'GET')

    getDataByPathParams(req, res, cars, '/api/model', 'GET')
    
    try {
        sendResponse(res,
            404,
            {error: "Not Found", message: "The requested route does not exist"}
        )
    } catch (error) {
        console.log(error.message)
    }
})

server.listen(PORT, () => console.log(`Connected on port: ${PORT}`))

