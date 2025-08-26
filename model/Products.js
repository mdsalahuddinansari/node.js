const mongoose = require("mongoose")
const productSchema =new mongoose.Schema({
    name:{type:String},
    email:{type:String},
    password:{type:String}
})
exports.Product=mongoose.model("Product",productSchema)