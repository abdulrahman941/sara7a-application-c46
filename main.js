import express from "express"
import bootstrap from "./src/app.controller.js"
import { port } from "./config/config.services.js"

const app = express()

await bootstrap(app, express)

if (!process.env.VERCEL) {
    const serverPort = port || 3000
    app.listen(serverPort, () => {
        console.log(`Example app listening on port ${serverPort}!`)
    })
}

export default app