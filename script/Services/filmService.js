const filmRepository = require('../repositories/filmRepository')

const listAllFilms = () => filmRepository.listAll()

const createFilm = (data) => {
    return filmRepository.add(data)
}

const updateFilm = (id, data) => {
    return filmRepository.update(id, data)
}

const deleteFilm = (id, dados) => {
    return filmRepository.exclude(id)
}

module.exports = {
    listAllFilms,
    createFilm,
    updateFilm,
    deleteFilm
}