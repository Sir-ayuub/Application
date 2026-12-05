const express = require('express')
const mysql = require('mysql2')
const app = express();
app.use(express.urlencoded({extended: true}))
app.use(express.json())
const path = require('path')
    const conn = mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "",
        database: "docol"
    })
app.get('/address',(req,res) => {
    res.sendFile(path.join(__dirname,'address.html'))
})
app.post('/process', (req,res) => {
    sql='insert into address value (null,?,?,?)'
})



app.listen(4000,()=> {
    console.log('Server is running port 4000')
})