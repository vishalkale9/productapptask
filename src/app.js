const express=require("express")
const bodyParser=require("body-parser")
const db=require("../db.js");
const routes=require("./routes/adminroutes.js")

const app=express();
//middlewares
app.use(express.static("public"));
app.use(bodyParser.json());
app.use(express.urlencoded({extended:true}));
app.use("/",routes);
app.set("view engine","views");


module.exports=app;