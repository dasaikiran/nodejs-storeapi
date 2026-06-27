require('dotenv').config()

const express = require('express')
const app = express()

const connectDB = require('./db/connect')
const ProductsRouter = require('./routes/products')

const notFound = require('./middleware/not-found')
const errorHandler = require('./middleware/errorHandler')

app.use(express.json())

//routes
app.use('/api/v1/products',ProductsRouter)

app.use(notFound)
app.use(errorHandler)


const PORT = process.env.PORT || 3000
console.time("startup")
const start = async()=>{
    try{
        await connectDB(process.env.MONGO_URI).then(()=>console.timeLog("startup","Connected To MongoDB"))
        app.listen(PORT,()=>{
            console.log(`server running at port ${PORT}`)
            console.timeEnd("startup")
    })
    }catch(err){
        console.log(err)
    }
}

start()