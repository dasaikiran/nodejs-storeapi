const productModel = require('../models/product')

const getAllProductsStatic = async (req,res)=>{
    const products = await productModel.find({
        name : { $regex: "accent",$options: 'i'}
    })
    res.status(200).json({products, nhbits: products.length})
}

const getAllProducts =async (req,res) =>{
    const {name, featured, company, sort : sorted} = req.query
    let queryObject = {}
    if(name){
        queryObject.name = { $regex: name, $options: 'i'}
    }
    if(featured){
        queryObject.featured = featured==='true'?true:false
    }
    if(company){
        queryObject.company = company
    }
    let result = productModel.find(queryObject)
    if(sorted){
        let sortList = sorted.split(",").join(" ")
        result.sort(sortList)
    }
    const products = await result
    res.status(200).json({products,nhbits: products.length})
}

module.exports = {getAllProductsStatic, getAllProducts}