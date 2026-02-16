const express = require('express')
const cors = require('cors')
const mysql2 = require('mysql2')

const app = express()
app.use(cors())
app.use(express.json())


const db= mysql2.createConnection({
    host:"localhost",
    user:"root",
    password:"Prasad@0210",
    database:"pizza"
})


app.get("/",(req,res)=>{
    const sql="SELECT * from contact"
    db.query(sql,(err,result)=>{
      if(err) return res.status(400).json(err)
        return res.json(result)
    })
})


app.post("/contact",(req,res)=>{
    const{name,email,contact_number}=req.body;
    const sql="INSERT INTO contact(name,email,contact_number) VALUES(?,?,?)"
    db.query(sql,[name,email,contact_number],(err,result)=>{
        if(err) return res.status(400).json(err)
            return res.json(err)
    })
})

app.listen(7000,()=>{
    console.log("listen");
})