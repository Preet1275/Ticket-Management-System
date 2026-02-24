const mongoose = require("mongoose");
const Comment = require("../models/comments");

exports.updateComment = async (req, res) => {
    try{
        const {comment}=req.body;

        const existingComment=req.resource;

        existingComment.comment=comment;
        
        await existingComment.save();

        res.status(200).json({message: "Comment updated", comment: existingComment});
        
    }
    catch(err){
        res.status(500).json({message: "Internal Server Error"});
    }
}

exports.deleteComment = async (req, res) => {
    try{
        const comment=await Comment.findByIdAndDelete(req.params.id);

        res.status(200).json({message: "Comment Deleted Successfully"});
    }
    catch(err){
        res.status(500).json({message: "Internal Server Error"});
    }
}
