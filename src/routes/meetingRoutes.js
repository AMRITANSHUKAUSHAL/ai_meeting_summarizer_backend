const express = require("express");
const prisma = require("../config/prisma");
const authMiddleware = require("../middlewares/authMiddleware");

const upload = require("../config/multer")
const transcribeAudio = require("../services/transcriptionServices");
const generateSummary = require("../services/aiService");
const router = express.Router();



router.post("/",authMiddleware,async(req,res)=>{
    try{

        const {title,transcript} = req.body;

        const meeting = await prisma.meeting.create({
            data:{
                title,
                transcript,
                userId:req.user.id
            }
        })
        res.status(201).json(meeting);

    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Server Error"
        })
    }
})


router.post("/upload",authMiddleware,upload.single("audio"),async(req,res)=>{
    try{

        const {title} = req.body;
        const filePath = req.file.path; 

        //Convert Speech To Text
        const transcript = await transcribeAudio(filePath)

        //For Summary
        const summary = await generateSummary(transcript)
        
        //Save Meeting
        const meeting = await prisma.meeting.create({
            data:{
                title,
                transcript,
                summary,
                userId:req.user.id
            }
        })

        res.status(201).json(meeting);

    }catch(error){
        res.status(500).json({
            message: "Upload failed"
        })
    }
})


module.exports = router;