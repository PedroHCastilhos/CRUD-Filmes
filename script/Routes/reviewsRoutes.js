const express = require("express")
const reviewsController = require("../Controllers/reviewsController")

const router = express.Router()

router.get("/films/:filmId", reviewsController.listAllReviews)
router.post("/", reviewsController.createReview)
router.put("/:id", reviewsController.updateReview)
router.delete("/:id", reviewsController.deleteReview)

module.exports = router