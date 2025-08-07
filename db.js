const mysql2=require("mysql2");
const dotenv=require("dotenv").config();
const conn=mysql2.createConnection({
  user:process.env.DB_USERNAME,
  password:process.env.DB_PASSWORD,
  host:process.env.DB_HOST,
  database:process.env.DB_NAME
})

conn.connect((err)=>{
    if(err)
    {
        console.log("Database is not Connected");
    }else
    {
        console.log("Database is connected...");
    }
})

module.exports=conn;