const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

role:{
type:String
},

salary:{
type:Number
},

department:{
type:String
}

});

module.exports = mongoose.model("Employee",EmployeeSchema);