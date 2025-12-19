import fs from 'node:fs/promises'
import { getData } from './getData.js'
import path from 'node:path'


export async function addNewSighting(parsedBody) {
    try {
        //console.log(`parsedBody: ${JSON.stringify(parsedBody)}`)
        const oldData = await getData()
        //console.log(oldData)
        //data.push(parsedBody)
        
        //await fs.writeFile(path.join('data', 'data.json'), data, 'utf8')
    } catch (error) {
        console.error('An error occurred:', error);
    }
}