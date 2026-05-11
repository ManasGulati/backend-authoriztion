const mongoose=require('mongoose');


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    role:{
        type:String,
        enum: ["Admin","Payed","Free"],
        required:true,
    },
    email:{
        type:String,
        required:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
    },
    date:{
        type:Date,
        default:Date.now(),
    },
});

module.exports=mongoose.model("user",userSchema);
