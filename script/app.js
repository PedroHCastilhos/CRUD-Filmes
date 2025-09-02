const express = require('express')
const filmRoutes = require('./Routes/filmRoutes')
const reviewsRoutes = require("./Routes/reviewsRoutes")
const app = express()
const port = 3000

app.use(express.json())

app.use('/films', filmRoutes)
app.use("/reviews", reviewsRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})