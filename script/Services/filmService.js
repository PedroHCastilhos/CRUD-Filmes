const filmRepository = require('../Repositories/filmRepository')

const listAllFilms = () => filmRepository.listAll()

const createFilm = (data) => {
    return filmRepository.add(data)
}

const updateFilm = (id, data) => {
    return filmRepository.updateFilm(id, data)
}

const deleteFilm = (id) => {
    return filmRepository.exclude(id)
}

const updateAttribute = (id, data) => {
    return filmRepository.updateAttribute(id, data)
}

module.exports = {
    listAllFilms,
    createFilm,
    updateFilm,
    deleteFilm,
    updateAttribute
}