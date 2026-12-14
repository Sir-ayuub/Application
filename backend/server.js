const express = require('express')
const conn = require('./config/db')
const app = express();

app.post('/people',(req,res)=>{
    const {name,tell,email,sex} = req.body
    if (!name || !tell || !email || !sex) {
    return res.status(400).json({
        message: 'All fields are required'
    })
}
    sql='insert into people values(null,?,?,?,?'
    conn.query(sql, [name, tell, email, sex], (err, result) => {

    if (err) {
        return res.status(500).json({
            message: err.message
        })
    }

    res.json({
        message: 'Inserted successfully'
    })
})
})

app.listen(4000, () => {
    console.log('Server is running port 4000!')
})