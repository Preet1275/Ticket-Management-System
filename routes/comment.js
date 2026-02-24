const express=require("express");
const router=express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const checkOwnership = require("../middlewares/checkOwnership");
const commentsController = require("../controllers/commentsController");

const Comment=require("../models/comments");

router.patch("/:id", authMiddleware, commentsController.updateComment);

router.delete("/:id", authMiddleware, checkOwnership(Comment, "user_id"), commentsController.deleteComment);

module.exports=router;