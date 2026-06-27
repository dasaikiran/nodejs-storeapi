require('dotenv').config()

const productModel = require('./models/product')
const connectDB = require('./db/connect')
const products = require('./products.json')

const populateProducts = async () =>{
    try{
        await connectDB(process.env.MONGO_URI)
        await productModel.deleteMany({})
        await productModel.create(products)
        console.log("data inserted successfully")
        process.exit(0)
    }catch(err){
        console.log(err)
        process.exit(1)
    }
}

populateProducts()