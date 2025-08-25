let filmsList = new Array()

function createFilms(titulo, descricao, diretor, ano, genero) {
    let film  = {
        tittle: titulo,
        description: descricao,
        director: diretor,
        realeaseDate: ano,
        gender: genero
    }
    return film
}

function readFilms() {
    return filmsList
}

function updateTittle(film, novoTitulo) {
    film.tittle = novoTitulo
    
    console.log("Titulo mudado")
}

function updateDescription(film, newDescription) {
    film.description = newDescription

    console.log("Descricao mudada")
}

function updateDirector(film, newDirector) {
    film.director = newDirector

    console.log("Diretor mudado")
}

function updateReleaseDate(film, newReleaseDate) {
    film.realeaseDate = newReleaseDate

    console.log("Data de lancamento mudada")
}

function updateGender(film, newGender) {
    film.gender = newGender

    console.log("Genero mudado")
}

function deleteFilms(i) {
    filmsList.splice(i, 1)
}
 
let film = createFilms("Star Wars", "Filmaco", "George Lucas", 1979, "Ficcao");
filmsList[filmsList.length] = film
let film2 = createFilms("Harry Potter", "Avaca que Vara", "Columbos", 2001, "Fantasia");
filmsList[filmsList.length] = film2
deleteFilms(0)
console.log(readFilms())