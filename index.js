const express=require('express');
const app=express();
require('dotenv').config();
const {db}=require("./config/db");
const {router}=require("./routes/route");

app.use(express.json());   
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, ngrok-skip-browser-warning');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

db();
app.use(router);


app.listen(process.env.PORT,()=>{
    console.log("server Started");
})
