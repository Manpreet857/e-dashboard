const jwt = require('jsonwebtoken')
const SECRET_KEY = "1234"


const Verifytoken = (req, res, next) => {
    let token = req.headers['authorization']
    // console.log("middelware called",token);
    if (token){
        token = token.split(' ')[1]?.trim()
      
        console.log(token)
        jwt.verify(token,SECRET_KEY,(err, decoded) => {
            if(err){ 
                console.log("error ",err) 
                return res.status(403).json({ meesage: "token is invaild or session time out ", succses: false }) }
            else {
req.user = decoded
                next();
            }
        })
    }
    else {

        return res.status(200).json({ message: "token in invaild or token is not provided", succses: false })
    }

}
module.exports = { Verifytoken, SECRET_KEY };