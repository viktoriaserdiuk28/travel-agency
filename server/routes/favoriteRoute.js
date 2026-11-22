const express = require("express");
const {
  getFavoriteHotel,
  getFavoriteTour,
  postFavoriteTour,
  postFavoriteHotel,
  deleteFavoriteTour,
  deleteFavoriteHotel,
} = require("../controllers/favoriteController");
const { auth } = require("../middleware/auth");
const router = express.Router();

router.get("/favorites/hotels", auth, getFavoriteHotel);
router.get("/favorites/tours", auth, getFavoriteTour);
router.post("/favorites/tours", auth, postFavoriteTour);
router.post("/favorites/hotels", auth, postFavoriteHotel);
router.delete("/favorites/hotels/:hotel_id", auth, deleteFavoriteHotel);
router.delete("/favorites/tours/:tour_id", auth, deleteFavoriteTour);

module.exports = router;
