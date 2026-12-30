import express from'express'
import bootstrap from './src/app.controller.js'
import { port } from './config/config.services.js'
const app = express()

const start = async () => {
    await bootstrap(app, express)
    app.get('/', (req, res) => res.send('Hello World!'))
    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
}

start().catch((error) => {
    console.error("Application startup failed:", error.message)
    process.exitCode = 1
})