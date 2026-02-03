
const router = require("express").Router();
const User = require("../models/User");

router.post("/register", async(req,res)=>{
  res.json(await User.create(req.body));
});

module.exports = router;
