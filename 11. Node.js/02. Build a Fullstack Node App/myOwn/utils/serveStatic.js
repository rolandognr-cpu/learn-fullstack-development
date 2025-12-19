import path from 'node:path'
import { sendResponse } from './sendResponse.js'
import fs from 'node:fs/promises'
import { getContentType } from './getContentType.js'

export async function serveStatic (baseDir, req, res) {

   const publicDir = path.join(baseDir, 'public')
   const filePath = path.join(
      publicDir,
      req.url === '/' ? 'index.html' : req.url
   )
   const ext = path.extname(filePath)
   const type = getContentType(ext)

  try {
   const content = await fs.readFile(filePath)
   sendResponse(res, content, type, 200)
  } catch (error) {
   if (error.code === 'ENOENT') {
      const _404 = await fs.readFile(path.join(publicDir, '404.html'))
      sendResponse(res, _404, 'text/html', 404)      
   } else {
      const _500 = `<html><h1>Server Error: ${error.code}</h1></html>`
      sendResponse(res, _500, 'text/html', 500)
   }
  }  
}
