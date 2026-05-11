const bcrypt=require('bcrypt');
const user=require('../models/user');
const jwt=require("jsonwebtoken");

const loginC=async(req,res)=>{
    try {
        const{email,password}=req.body;
        let Ruser=await user.findOne({email});

        if(!Ruser){
            return res.status(400).json({
                success:false,
                message:"email doesn't exist"
            });
        };

        if(await bcrypt.compare(password,Ruser.password)){

            const payload={
                email:Ruser.email,
                id: Ruser._id,
                role: Ruser.role
            }

            let token=jwt.sign(payload,process.env.key,{
                expiresIn:"2h"
            });
            Ruser=Ruser.toObject();
            Ruser.token=token;
            Ruser.password=undefined;
            const opt={
                expires:new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
                httpOnly:true
            };

            return res.cookie("Token",token,opt).status(200).json({
                success:true,
                data:Ruser,
                message:"logged in"
            });



        }else{
            return res.status(400).json({
                success:false,
                message:"incorrect password"
            });
        }



        res.status(200).json({
            success:true,
            message:"logged in"
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            data:"error",
            message:error.message
        })
    }
};

const signupC=async(req,res)=>{
    try {
        const{name,role,email,password}=req.body;

        if(await user.findOne({email})){
            return res.status(400).json({
                success:false,
                message:"email already exist"
            });
        };

        let pass;
        try {
            pass=await bcrypt.hash(password,10);
        } catch (error) {
            return res.status(500).json({
                success:false,
                data:"error in hashing password",
                message:error.message
            })
        }
        
        const info=new user({
            name,role,email,password:pass
        });

        const save=await info.save();

        return res.status(200).json({
            success:true,
            data:save,
            message:"data addded"
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            data:"error",
            message:error.message
        })
    }
};

module.exports={loginC, signupC};