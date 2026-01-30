const express = require('express');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 3000;
app.get('/',(req,res)=>{
    res.send("aloo khaoge");
    })


    app.get('/hlo',(req,res)=>{
        res.send("hlo bro");
    })
    app.listen(port,()=>{
        console.log(`Example app listening on port ${port}`);
    });