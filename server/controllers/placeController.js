const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../middlewares/user");

const {
  addPlace,
  getPlaces,
  updatePlace,
  singlePlace,
  userPlaces,
  searchPlaces,
} = require("../controllers/placeController");

router.get("/", getPlaces);

router.post("/add-places", isLoggedIn, addPlace);
router.get("/user-places", isLoggedIn, userPlaces);
router.put("/update-place", isLoggedIn, updatePlace);

router.get("/search/:key", searchPlaces);   // ✅ before :id
router.get("/:id", singlePlace);

module.exports = router;