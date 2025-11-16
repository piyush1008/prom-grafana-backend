import express from "express";
import client from "prom-client";
import { middleware } from "./middleware";
import { metricsMiddleware } from "./metricMiddleware";

const app=express();


app.use(middleware);
app.use(metricsMiddleware)

app.get("/",(req,res)=>{
    res.send({
        user:"users"
    })
})

app.get("/cpu",(req,res)=>{
    new Promise((r)=> setTimeout(r, 2000));

    res.json({
        cpu:"cpu"
    })
})

app.get("/users",async(req,res)=>{
    console.log("now here")
    await new Promise(r=> setTimeout(r,3000))
    res.json({
        message:"users"
    })
})

app.get("/metrics",async(req,res)=>{
    const metrics=await client.register.metrics();
    res.set('Content-Type', client.register.contentType);
    res.end(metrics);
})




app.listen(8002);

