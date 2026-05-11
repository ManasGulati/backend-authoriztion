const jwt=require('jsonwebtoken');

let obj;

const auth=(req,res,next)=>{
    try{
        const token=req.body.token;
        try{
            obj=jwt.verify(token,process.env.key);
            next();
        }catch{}
    }catch{
        res.json({
            message:"user not authorized"
        })
    }
}

const isAdmin=(req,res,next)=>{
    if(obj.role!=="admin"){
        return res.json({
            message:"you are not admin"
        })
    }
    next();
}

module.exports={isAdmin,auth};