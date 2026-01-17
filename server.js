import express from "express";

const app=express()


app.get("/",(req,res)=>{
    console.log("Hii")
    res.status(200).json({
        "Message":"hii"
    })
})

app.listen(5000,()=>{
    console.log("Server started")
})