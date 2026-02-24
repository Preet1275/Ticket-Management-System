const express=require("express");
const router=express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const ticketsController = require("../controllers/ticketsController");

router.post("/", authMiddleware, ticketsController.createTicket);

router.get("/", authMiddleware, ticketsController.getTickets);


router.patch("/:id/assign", authMiddleware, ticketsController.assignTicket);

router.patch("/:id/status", authMiddleware, ticketsController.updateStatus);

router.delete("/:id", authMiddleware, ticketsController.deleteTicket);

router.post("/:id/comments", authMiddleware, ticketsController.addComment);

router.get("/:id/comments", authMiddleware, ticketsController.getComments);


module.exports=router;