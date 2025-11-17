const mongoose = require('mongoose')

const ProductsSchema = new mongoose.Schema(
    {
        name: String,
        price: String,
        category: String,
        company: String,
        userid: String  
    }
)
module.exports = mongoose.model("Products", ProductsSchema)