const express = require("express");
const router = express.Router();

router.use("/user", require("./user"));
router.use("/places", require("./place"));
router.use("/bookings", require("./booking"));

router.get("/", (req, res) => {
  res.json({ msg: "API working" });
});

module.exports = router;