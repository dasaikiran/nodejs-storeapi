const notFound = (req,res) =>{
    res.status(400).json({msg: "The page is not Found"})
}

module.exports = notFound