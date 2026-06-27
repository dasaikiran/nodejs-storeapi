const errorHandler = (err,req,res) => {
    res.status(500).json({msg: "something went wrong. Please try again later"})
}

module.exports = errorHandler