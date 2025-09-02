let films = []

const listAll = () => films

const searchById = (id) => films.find(f => f.id === id);

const add = (film) => {
    film.id = films.length + 1;
    films.push(film)
    return film
}

const updateFilm = (id, updateData) => {
    const film = searchById(id)
    if(!film) {
        return null
    } else {
        film.tittle = updateData.tittle || film.tittle
        film.description = updateData.description || film.description
        film.director = updateData.director || film.director
        film.releaseDate = updateData.releaseDate || film.releaseDate
        film.gender = updateData.gender || film.gender

        return film
    }
}

const exclude = (id) => {
    const index = films.findIndex(f => f.id === id)
    if(index === -1) {
        return false
    }

    films.splice(index, 1)
    return true
}

const updateAttribute = (id, updateData) => {
    const film = searchById(id)

    if(!film ) {
        return null
    } 
    
    Object.assign(film, updateData)
    return film
}

module.exports = {
    listAll, 
    searchById,
    add,
    updateFilm,
    exclude,
    updateAttribute
}
