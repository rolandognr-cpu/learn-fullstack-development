// handleGet
import { getData } from "../utils/getData.js";
import { parseJSONBody } from "../utils/parseJSONBody.js";
import { sendResponse } from "../utils/sendResponse.js";
import { addNewSighting } from "../utils/addNewSighting.js";

export async function handleGet(res) {
    const data = JSON.stringify(await getData())
    sendResponse(res, data, 'application/json', 200)
}

// handlePost
export async function handlePost(req, res) {    
    try {
        const parsedBody = await parseJSONBody(req)
        console.log(typeof(parsedBody))
        await addNewSighting(parsedBody)
        //sendResponse(res, JSON.stringify(parsedBody), 'application/json', 201 )
    } catch (error) {
        sendResponse(res, JSON.stringify({error}), 'application/json', 300)
    }


}