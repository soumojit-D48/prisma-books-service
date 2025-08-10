require('dotenv').config()
const express = require('express')
const authorRoutes = require('./routes/authorRoutes.js')
const booksRoutes = require('./routes/bookRoutes.js')

const app = express()
app.use(express.json())

app.use('/api/author', authorRoutes)
app.use('/api/book', booksRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))
