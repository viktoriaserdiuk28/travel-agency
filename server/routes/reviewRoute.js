const express = require("express");
const {
  postReview,
  getReviews,
  getAllReviews,
} = require("../controllers/reviewController");
const { auth } = require("../middleware/auth");
const router = express.Router();

router.post("/hotels/:id/reviews", auth, postReview);
router.get("/hotels/:id/reviews", getReviews);

router.post("/tours/:id/reviews", auth, postReview);
router.get("/tours/:id/reviews", getReviews);

router.get("/reviews", getAllReviews);

module.exports = router;
