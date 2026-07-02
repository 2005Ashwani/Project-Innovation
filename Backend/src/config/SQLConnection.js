const mysql = require("mysql2/promise");

async function SQLDB() {
  try {
    const con = await mysql.createConnection({
      host: "localhost",
      port: 3306,
      user: "root",
      password: "golu",
        database: "project-2"
    });

    console.log("Connected to the SQL !!");

    return con;

  } catch (error) {
    console.error("Database connection error:", error);
    throw error;
  }
}

module.exports = SQLDB();