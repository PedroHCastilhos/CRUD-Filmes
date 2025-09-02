let reviews = []

const listAll = (filmId) => {
    return reviews.filter(r => r.filmId === filmId)
}

const searchById = (id) => reviews.find(r => r.id === id);

const add = (review) => {
    review.id = reviews.length + 1
    reviews.push(review)
    return review
}

const updateReview = (id, updateData) => {
    const review = searchById(id)

    if(!review) {
        return null
    } else {
        review.filmId = updateData.filmId || review.filmId
        review.note = updateData.note || review.note
        review.description = updateData.description || review.description
        review.author = updateData.author || review.author

        return review
    }
}

const exclude = (id) => {
    const index = reviews.findIndex(f => f.id === id)
    if(index === -1) {
        return false
    }

    reviews.splice(index, 1)
    return true
}

module.exports = {
    listAll, 
    searchById,
    add,
    updateReview,
    exclude
}
