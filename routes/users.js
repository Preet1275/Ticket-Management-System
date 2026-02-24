const express=require("express");
const router=express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const usersController = require("../controllers/usersController");

router.post("/", authMiddleware, usersController.createUser);

router.get("/", authMiddleware, usersController.getUsers);

module.exports=router;