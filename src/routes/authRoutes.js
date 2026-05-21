const express = require("express");
const bcrypt = require("bcryptjs");
const prisma = require("../config/prisma");
const jwt = require("jsonwebtoken");    

const router = express.Router();

router.post("/register",async(req,res)=>{
    try{

        const {name,email,password} = req.body;

        const existingUser = await prisma.user.findUnique({
            where:{
                email
            }
        })
        
        if(existingUser){
            return res.status(400).json({
                message:"User Already Exists"
            })
        }

        //Hashed Password
        const hashedPassword = await bcrypt.hash(password,10);

        //create User
        const user = await prisma.user.create({
            data:{
                name,
                email,
                password:hashedPassword,
            }
        })

        res.status(201).json({
            message:"User Registered",
            user,
        })

    }catch(error){

        res.status(500).json({
            message: "Server Error"
        })
    }
})

router.post("/login",async(req,res)=>{
    try{

        const {email,password} = req.body;
        //find user
        const user = await prisma.user.findUnique({
            where:{
                email
            }
        })

        if(!user){
            return res.status(400).json({
                message:"Invalid Credentials",
            })
        }

        //compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password,
        )

        if(!isMatch){
            return res.status(400).json({
                message:"Invalid Credentials"
            })
        }


        //Generate Token
        const token = jwt.sign(
            {
                id:user.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        )

        res.json({
            message:"Login Successfully",
            token,
        })

    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Server Error"
        })
    }
})



module.exports = router;