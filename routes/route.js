const express=require('express');
const router=express.Router();
const {loginC,signupC}=require('../controllers/authC');
const {auth,isAdmin}=require('../middleware/auth');

router.post("/login",loginC);
router.post("/signup",signupC);
router.get('/admin',auth,isAdmin,()=>{
    res.send("Welcome Admin");
})

module.exports={router};