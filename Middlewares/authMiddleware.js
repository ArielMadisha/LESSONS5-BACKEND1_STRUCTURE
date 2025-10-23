const jwt = require('jsonwebtoken')


const authMiddleware = async (req, res) => {
    const authHeader = req.Headers['authorization']

    if(!authHeader) {
        return res.status(401).json({
            message: "Auth header missing or malformed"
        })
    }

    try{
        const decode = jwt.verify(authHeader, "hellothisisasecret")

        req.user = decoded
    }
    catch(err){
        return res.status(400).json({
            message: "Invalid or expired token"
        })
    }
}