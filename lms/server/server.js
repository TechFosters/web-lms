import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDb from './config/db.js'
import clerkWebHooks from './controllers/webhook.js'
dotenv.config()

const app = express()

await connectDb();

app.use(express.json())
app.use(cors())

app.get('/',(req, res)=>{
    res.send({
        status: 200,
        message: 'API HEALTH CHECK => GOOD'
    })
})
app.post('/clerk', express.json(),clerkWebHooks )

const PORT = process.env.PORT

app.listen(process.env.PORT, (err)=>{
    if(err){
        console.log(`error starting the server: err.message`)
    }
    console.log(`server is up and running at port: ${PORT}`)
})