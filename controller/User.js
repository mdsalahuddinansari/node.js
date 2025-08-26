const { Product } = require("../model/Products");

exports.createUser = async (req, res) => {
  const result = await new Product(req.body);
  result.save();
  res.send({ message: "data save", result: result });
};

exports.getUser = async (req, res) => {
  const result = await Product.find({});
  res.send({ message: "data fetch", result: result });
};


exports.getOneUser = async (req,res)=>{

    const {id} =req.params
    console.log(id);

const result = await Product.findOne({_id:id})
res.send({message:"data fetch",result:result})
  }


  exports.deleteUser = async (req,res)=>{
    const {id} =req.params
    // console.log(id);
    const result = await Product.deleteOne({_id:id})
    res.send({message:" delete data fetch",result:result})
      }


      exports.updateUser = async (req,res)=>{
        const {id} = req.params
        const result = await Product.updateOne({_id:id},{ $set: req.body})
        res.send({message:"update data fetch",result:result})
          }