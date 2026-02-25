
const express = require("express");
const router = express.Router();

router.get("/",(req,res)=>res.json({msg:"all bookings"}));
router.post("/",(req,res)=>res.json({msg:"create booking"}));

module.exports = router;
