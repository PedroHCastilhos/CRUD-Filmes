const express = require('express')
const filmRoutes = require('./Routes/filmRoutes')
const app = express()
const port = 3000

app.use(express.json())

app.use('/films', filmRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})