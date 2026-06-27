const productModel = require('../models/product')

const getAllProductsStatic = async (req,res)=>{
    const products = await productModel.find({
        name : { $regex: "accent",$options: 'i'}
    })
    res.status(200).json({products, nhbits: products.length})
}

const getAllProducts =async (req,res) =>{
    const {name, featured, company, sort : sorted, fields, customFilters} = req.query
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
    if(customFilters){
        let customMap = {
            '>' : '$gt',
            '>=' : '$gte',
            '<' : '$lt',
            '<=' : '$lte',
            '=' : '$eq',
        }
        let regex = /(>=|<=|<|>|=)/g
        let filter = customFilters.replace(regex,(match)=>`-${customMap[match]}-`)
        console.log(filter)
        let options = ['price', 'rating']
        filters = filter.split(',').forEach((item) =>{
            const [field, operator, value] = item.split('-')
            if(options.includes(field)){
                queryObject[field] = queryObject[field] ? {
                    ...queryObject[field],
                    [operator] : Number(value)
                }: {[operator]: Number(value)}
            }
        })
        console.log(queryObject)
    }

    let result = productModel.find(queryObject)
    if(sorted){
        let sortList = sorted.split(",").join(" ")
        result = result.sort(sortList)
    }
    if(fields){
        const fieldString = fields.split(',').join(" ")
        result = result.select(fieldString)
    }

    const page = Number(req.query.page) <= 0 ? 1 : Number(req.query.page)|| 1
    const givenlimit = Number(req.query.limit) || 10
    const toskip = (page - 1) * givenlimit 

    result = result.skip(toskip).limit(givenlimit)

    const products = await result

    res.status(200).json({products,nhbits: products.length})
}

module.exports = {getAllProductsStatic, getAllProducts}