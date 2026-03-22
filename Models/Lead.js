const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({
name:{
    type:String,
    required:true
},
email:String,
phone:Number,
status:{
    type:String,
    enum:["new","contacted","closed"],
    default:"new"
},
user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
}

},{timestamps:true})

module.exports = mongoose.model("Lead",LeadSchema);
