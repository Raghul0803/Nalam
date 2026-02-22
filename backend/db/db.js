const Database = require("better-sqlite3")
const path = require("path");
const dbPath = path.join(__dirname , "nalam.db")
const db = new Database(dbPath)
try{
    db.prepare(`CREATE TABLE IF NOT EXISTS customer(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, mobile_no INTEGER NOT NULL, address TEXT, line TEXT)`).run()
    db.prepare(`CREATE TABLE IF NOT EXISTS daily_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER NOT NULL,
  date TEXT NOT NULL,           -- YYYY-MM-DD
  liters REAL NOT NULL,
  UNIQUE(customer_id, date)
)
`).run()
    console.log("Database Connected... and Table ready")
}
catch(err){
    console.log("Error Occured: ",err.message)
}

console.log("USING DB:", path.join(__dirname, "nalam.db"));


module.exports = db