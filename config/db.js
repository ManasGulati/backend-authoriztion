const mongoose=require('mongoose');

const db=()=>{
    mongoose.connect(process.env.DB,{})
    .then(()=>console.log("Database Connected"))
    .catch((e)=>{
        console.log("Database Connection failed");
        console.log(e.message);
        process.exit(1);
    })
}

module.exports={db};
