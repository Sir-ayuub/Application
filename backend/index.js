const express = require('express')
const app = express();
const path = require('path')

app.get('/page2', (req,res) => {
    res.sendFile(path.join(__dirname,('index.html')))
})
app.get('/process',(req,res) => {
    name= req.query.txt1,
    tell= req.query.txt2,
    res.send(`Hi Myname is ${name} and My phone ${tell}`)
})
app.get('/tests', (req, res) => {
    res.send('Hello boy welcome')
})

app.listen(5000, () => {
    console.log('Server is running 5000')
})