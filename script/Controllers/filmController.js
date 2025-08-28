const filmService = require('../Services/filmService')

const listAllFilms = (req, res) => {
    res.json(filmService.listAllFilms())
}

const createFilm = (req, res) => {
    res.json(filmService.createFilm(req.body))
    res.status(201).json(newFilm)
}

const updateFilm = (req, res) => {
    const id = parseInt(req.params.id)
    const updatedFilm = filmService.updateFilm(id, req.body)

    if(!updatedFilm) {
        return res.status(404).json('Filme não encontrado')
    }

    res.json(updateFilm)
}

const deleteFilm = (req, res) => {
    const id = parseInt(req.params.id)
    const sucess = filmService.deleteFilm(id)

    if(!sucess) {
        return res.status(404).json('Filme não encontrado')
    }

    res.json(`Filme com id ${id} foi deletado com sucesso`)
}

module.exports = {
    listAllFilms,
    createFilm,
    updateFilm,
    deleteFilm
}