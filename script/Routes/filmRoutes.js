const express = require('express')
const filmController = require('../Controllers/filmController')

const router = express.Router()

router.get('/', filmController.listAllFilms)
router.post('/', filmController.createFilm)
router.put('/:id', filmController.updateFilm)
router.delete('/:id', filmController.deleteFilm)
router.patch('/:id', filmController.updateAttribute)

module.exports = router