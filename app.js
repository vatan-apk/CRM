require("dotenv").config();
const express= require("express");
const app = express();
const path = require("path");
const Ejs_mate=require("ejs-mate");
const User = require("./Models/User");
const Lead = require("./Models/Lead");
const methodOverride= require("method-override");
const leadRoute= require("./routes/leadRoutes");
const userRoute = require("./routes/userRoutes");
const PORT = process.env.PORT || 8080;

const session = require("express-session");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")));
app.use(session({secret:"mysecretkey",resave:false,saveUninitialized:true}));
app.use((req,res,next)=>{
    res.locals.user = req.session.user;
    next();
})
app.engine("ejs",Ejs_mate);


const mongoose = require('mongoose');
main()
.then(()=>{console.log("Connection Successful")})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect(process.env.Mongo_URL);

}

app.use("/",leadRoute);
app.use("/",userRoute);

app.get("/terms",(req,res)=>{
    res.render("TermsCond/TermsCond.ejs")
})


app.listen(PORT,(req,res)=>{
    console.log("Server Started");
})