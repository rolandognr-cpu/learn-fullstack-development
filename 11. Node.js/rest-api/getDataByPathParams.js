import { sendResponse } from "./sendResponse.js"

export function getDataByPathParams(req, res, vehicles, endpointUrl, method) {

    if ( req.url.toLocaleLowerCase().startsWith(endpointUrl) && req.method === method ) {
        const paramValue = req.url.split('/').pop()
        const paramName = req.url.split('/').at(-2)
        const filteredData = vehicles.filter((vehicle) => {
            return vehicle[paramName].toLowerCase() === paramValue.toLowerCase()
        })
        sendResponse(res, 200, filteredData)
    }
}