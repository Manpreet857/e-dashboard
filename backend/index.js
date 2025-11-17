const express = require('express');
const cors = require('cors');
require('./db/config')
const User = require('./db/user')
const app = express();
const Products = require('./db/products')
const jwt = require('jsonwebtoken');
const {Verifytoken,SECRET_KEY} = require('./db/token')

app.use(cors())
app.use(express.json());
// app.get("/",(req,resp)=>{
//     resp.send("done")
// })
app.post("/Signup", async (req, resp) => {
  const user = new User(req.body);
  let result = await user.save();
  resp.send(result)
  console.log(result)
})


app.post("/addproduct", async (req, resp) => {
  if (req.body.name && req.body.price && req.body.category && req.body.company && req.body.userid) {
    const Product = new Products(req.body)
    let result = await Product.save();
    try {
      if (result) {
        return resp.status(200).json({ message: "product added succfully", succses: true, result });
      }
      else { return resp.status(401).json({ message: "product not added", succses: false, result }); }
    } catch (error) {
      return resp.status(401).json({ message: "product not added", succses: false });
    } 
  }
  else { return resp.status(401).json({ message: "product not added", succses: false, result }); }

})
app.post("/login", async (req, resp) => {
  if (req.body.email && req.body.password) {
    const email = req.body.email
    const password = req.body.password
    console.log(password)
    const user = await User.findOne({ email: email, password: password }).select("-password")



    if (user) {
      jwt.sign({ user },SECRET_KEY,{ expiresIn: "2h" },(err, token) => {
        if (err) {
          return resp.status(403) 
            .json({ messagae: "You enterd wrong email or password", succses: false, })
        } else {
          const users = {user,token};
          // resp.send({user:{user,token }})
          return resp.status(200)
            .json({ messagae: "login succfuly", succses: true, users })
        }

      }) 

    }
    else {
      console.log("You enterd wrong email or password");

      return resp.status(403)
        .json({ messagae: "You enterd wrong email or password", succses: false, })
    }

  }
  else {
    console.warn("something went wrong");
    return resp.status(403)
      .json({ messagae: "You enterd wrong email or password", succses: false, })
  }
})

app.get("/products",Verifytoken,async (req, resp) => {
  let products = await Products.find()
  
  console.log("working")
  if (products.length > 0) {
    return resp.status(200).send({ message: "Listed succfuly", succses: true, products })
  }
  else {
    return resp.status(402).json({ message: "Something went wrong Product not listed", succses: false })
  }
 
})
app.delete("/product/delete/:id",Verifytoken ,async (req, resp) => {
  let product = await Products.deleteOne({ _id: req.params.id });
  if (product) {
    return resp.status(200).json({ message: "Deleted succfult", succses: true })
  } else return resp.status(200).json({ message: "Not deleted", succses: false })

})
app.get("/product/:id", async (req, resp) => {
  let result = await Products.findOne({ _id: req.params.id })
  if (result) {
    return resp.status(200).json({ message: "Product found succsesfully", succses: true, result })
  }
  else return resp.status(402).json({ message: "not found anything", succses: false })

})
app.put('/product/:id', async (req, resp) => {
  let result = await Products.updateOne(

    { _id: req.params.id },
    {
      $set: req.body
    }

  )
  if (result.modifiedCount > 0) {
    console.log("updating")
    return resp.status(200).json({ message: "Updated done", succses: true, result })
  }
  else { return resp.status(401).json({ message: "not updated item not founded or something went worng", succses: false }) }
})

app.get('/search/:key', async (req, resp) => {
  let result = await Products.find({
    "$or": [
      { name: { $regex: req.params.key } }
    ]
  })
  resp.send(result);
})
app.listen(5100)