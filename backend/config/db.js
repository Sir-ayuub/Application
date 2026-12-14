import msql from 'mysql2'
const conn = msql.createConnection({
    host : 'localhost',
    user: 'root',
    password: "",
    database: "SOS",
    port: "3307"
})

export default conn