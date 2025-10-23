const express = require('express')
const authRoutes = require('./Routes/authRoute')


const app = express()


app.use(express.json())


app.use('/api/v1/auth', authRoutes)

app.listen(3000, () => console.log('Server running on port 3000'))

