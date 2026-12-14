import msql from 'mysql2'
const conn = msql.createConnection({
    host : 'localhost',
    user: 'root',
    password: "",
    database: "",
    port: "3307"
})