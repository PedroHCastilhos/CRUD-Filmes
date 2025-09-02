const reviewsRepository = require("../Repositories/reviewsRepository")
const filmRepository = require("../Repositories/filmRepository")

const listAll = (filmId) => reviewsRepository.listAll(filmId)

const createReview = (data) => {
    const film = filmRepository.searchById(data.filmId)
    if(!film) {
        return null
    }
    return reviewsRepository.add(data)
}

const updateReview = (id, data) => {
    return reviewsRepository.updateReview(id, data)
}

const deleteReview = (id) => {
    return reviewsRepository.exclude(id)
}

module.exports = {
    listAll,
    createReview,
    updateReview,
    deleteReview
}