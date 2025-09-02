const reviewsService = require("../Services/reviewsService")

const listAllReviews = (req, res) => {
    const filmId = parseInt(req.params.filmId)
    res.json(reviewsService.listAll(filmId))
}

const createReview = (req, res) => {
    res.json(reviewsService.createReview(req.body))
    res.status(201).json(newReview)
}

const updateReview = (req, res) => {
    const id = parseInt(req.params.id)
    const review = reviewsService.updateReview(id, req.body)

    if(!updateReview) {
        return res.status(404).json("Review não encontrada")
    }

    res.json(review)
}

const deleteReview = (req, res) => {
    const id = parseInt(req.params.id)
    const sucess = reviewsService.deleteReview(id)

    if(!sucess) {
        return res.status(404).json("Review não encontrada")
    }

    res.json(`Review com id ${id} foi deletada com sucesso`)
}

module.exports = {
    listAllReviews,
    createReview,
    updateReview,
    deleteReview
}