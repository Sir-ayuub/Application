const mysql = require('mysql2')
const express = require('express')
const app = express();

const path = require('path')

app.get('/page2', (req,res) => {
    res.sendFile(path.join(__dirname,('index.html')))
})
app.use(express.urlencoded({extended: true}))
app.use(express.static('public'))

const conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "docol"
})
app.get('/people', (req,res) => {
    res.sendFile(path.join(__dirname,'people.html'))
})
app.post('/process1',(req,res) => {
    sql='insert into employee value (null,?,?,?,?)';
    name=req.body.txt1; tell=req.body.txt2; address=req.body.txt3; email=req.body.txt4
    conn.query(sql,[name,tell,address,email],(err,result) => {
        if(err)
            return `error is ${err}`
            res.send(result.affectedRows===1 ? 'inserted successfully': 'failed data')
    })
    // conn.end()
})
app.get('/laodData',(req,res)=> {
    sql='select emp_no, emp_name from employee order by emp_no asc limit 10'
    conn.query(sql,(err,result) => {
        if(err)
            return res.json({'msg': `error is ${err}`})
        res.json(result)
    })
})
app.get('/process',(req,res) => {
    name= req.query.txt1,
    tell= req.query.txt2,
    res.send(`Hi Myname is ${name} and My phone ${tell}`)
})
app.post('/process',(req,res) => {
    name= req.body.txt1,
    tell = req.body.txt2,
    sex= req.body.sex,
    nation = req.body.nation
    if(sex === 'male')
        res.send(`Hi <b> Sir: ${name} your Notion is ${nation} i will call you ${tell}`)
    else 
            res.send(`Hi <b> Madam: ${name} your Notion is ${nation} i will call you ${tell}`)
})
app.get('/pages', (req,res) => {
    res.sendFile(path.join(__dirname,"form.html"))
})
app.get('/tests', (req, res) => {
    res.send('Hello boy welcome')
})
app.get('/person', (req,res) => {
    res.sendFile(path.join(__dirname,"person.html"))
})

app.listen(5000, () => {
    console.log('Server is running 5000')
})