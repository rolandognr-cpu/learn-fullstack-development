export function sendResponse(res, content, contentType, statusCode) {
    res.statusCode = statusCode
    res.setHeader('Content-Type', contentType)
    res.end(content)
}