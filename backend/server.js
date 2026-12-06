const express = require('express')
const mysql = require('mysql2')
const app = express();
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
const path = require('path')
const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "docol"
})
    conn.connect((err) => {
        if(err)
            return `Connection Error ${err.message}`
        console.log('Connection is successfully!')
    })
app.get('/address', (req, res) => {
    res.sendFile(path.join(__dirname, 'address.html'))
})
app.post('/process1', (req, res) => {
    sql ="insert into address values(null,?,?,?)";
    village = req.body.txt1; district = req.body.txt2; area = req.body.txt3;
    conn.query(sql, [village, district, area], (err, result) => {
        if (err)
        return res.status(500).send(err.send)
        res.send(result.affectedRows === 1 ? 'insert Success!' : 'failed data')
    })
    // conn.end()
})
app.get('/loadData', (req,res) => {
    sql="select * from address order by add_no asc limit 5"
    conn.query(sql,(err,result) => {
        if(err) 
            return res.json({'msg': `error is ${err.message}`})
        res.json(result)
    })
})
app.listen(4000, () => {
    console.log('Server is running port 4000!')
})