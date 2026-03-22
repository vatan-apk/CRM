const User = require("../Models/User");
const bcrypt = require("bcrypt");

const showLogin = (req,res)=>{
    res.render("User/Login.ejs",{
        success: req.query.success,
        error: req.query.error
    });
};

const showSignup = (req,res)=>{
    res.render("User/SignUp.ejs",{
        error: req.query.error,
        success: req.query.success
    });
}

const signup = async(req,res)=>{
 const {name,email,password} =req.body;
    
    const existingUser = await User.findOne({email});
    if(existingUser){
return res.redirect("/signup?error=User already exists");
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const user= new User({name,email,password: hashedPassword});
    await user.save();
    console.log(user);
    req.session.user = user;
res.redirect("/");
   };

const login = async(req,res)=>{
 const {email,password} =req.body;
    const user = await User.findOne({email});
   if(!user){
    return res.redirect("/login?error=User not found");
   }
   const isMatch = await bcrypt.compare(password,user.password);
   if(!isMatch){
    return res.redirect("/login?error=Password Incorrect");
   }
   req.session.user = user;
   res.redirect("/");
}  

const logout = (req,res)=>{
    req.session.destroy();
    res.redirect("/login");
}

module.exports = {
    showLogin,
    showSignup,
    login,
    logout,
    signup
}