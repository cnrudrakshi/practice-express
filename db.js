// db.js
const mysql = require("mysql2/promise");

async function createDataBaseConnection() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "password",
    database: "myapis",
  });
  return connection;
}

module.exports = createDataBaseConnection;
