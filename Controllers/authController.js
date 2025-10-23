const {users} = require('../Models/user')
const { v4 } = require('uuid')
const jwt = require('jsonwebtoken')


const registerUser = async (req, res) => {
    const { name, email, password} = req.body

    users.push ({id: v4(), name, email, password, isStudent: false})

    res.status(200).json({
        message : "User created successfully."
    })
}

const login = async (req, res) => {
    const { email, password} = req.body

    if(!email || !password){
        return res.status(400).json ({
            message: "Missed email or password"
        })
    }

    const user = users.find(u => u.email == email && u.password == password)

    if(!user) {
        return res.status(400).json({
            message: "User not found or Password is wrong"
        })
    }

    const token = jwt.sign({ id: user.id }, "hellothisisasecret", {expiresIn: '5m'})

    res.status(200).json({
        token
    })

}

const getProfile = async (req, res) => {
    const token = req.headers.authorization

    const decodedData =jwt.decode(token, "hellothisisasecret")

    const user = users.filter(u => u.id == decodedData.id)

    res.status(200).json({
        user
    })
}


module.exports = { registerUser, login, getProfile }