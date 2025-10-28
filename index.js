import express from "express"
const router = express();

router.get('/',(req,res)=>{
    res.send("Hello World");
})

router.listen(5000);