const express = require('express')
const app = express();
app.get('/tests', (req,res) => {

})

app.listen(5000,() => {
    console.log('Server is running 5000')
})