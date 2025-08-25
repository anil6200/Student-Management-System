const mongoose=require('mongoose');

const StudentManagement=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    roll_no:{
        type:String,
        required:true,
        unique:true,
    },
    course:{
        type:String,
        required:true,
        enum:["BCA","MCA","BSc","MBA","MA","BA","BBA"],
    },
    marks:{
        type:Number,
        required:true,
        min:0,
        max:100,
    },

},{timestamps:true});

module.exports=mongoose.model('StudentDetails',StudentManagement);