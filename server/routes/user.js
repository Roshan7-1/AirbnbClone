
const express = require("express");
const router = express.Router();

router.post("/register",(req,res)=>res.json({msg:"register"}));
router.post("/login",(req,res)=>res.json({msg:"login"}));
router.get("/logout",(req,res)=>res.json({msg:"logout"}));

module.exports = router;
