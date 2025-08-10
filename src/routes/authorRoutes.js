const express = require('express')

const authorController = require('../controllers/authorController.js')

const router = express.Router()

router.post('/add-author', authorController.addAuthor)

module.exports = router