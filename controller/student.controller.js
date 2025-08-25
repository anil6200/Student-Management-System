const { response } = require('express');
const StudentDetails=require('../Models/student.models');

exports.studentsList=async (request,response)=>{
    try{                                                           // we can also use :-const studentsArray=request.body.students
        let StudentData;

        if(Array.isArray(request.body)){
            StudentData=await StudentDetails.insertMany(request.body);     //agr body mein array hai to insert many mtlb ek se jada students ki details insert krni ho
        }
        else{
            const {name,roll_no,marks,course,}=request.body;       //agr sirf ek student ka data insert krna ho agr body m single object ho tb create kro
            StudentData=await StudentDetails.create({name,roll_no,marks,course});
            
        }
        response.status(201).json({
            success:true,
            StudentData:StudentData,
            message:"Student Record created Successfully"
        });
    }catch(e){
        response.status(500).json({
            success:false,
            message:e.message
        })
    }
}

exports.getallData=async (request,response)=>{
    try{
    const allStudentsData =await StudentDetails.find();
    response.status(200).json({
        success:true,
        allStudentsData:allStudentsData,
        message:'All Students Data'
    })
    }catch(e){
        response.status(500).json({
            success:false,
            message:e.message
        })
    }
}
     
exports.getStudentByid=async (request,response)=>{
    try{
        const studentId =request.params.studentId;
        const student=await StudentDetails.findById(studentId);
        if(!student){
            response.status(400).json({
                success:false,
                message:`Student with id ${studentId} not Found`
            });
        }
        else{
            response.status(200).json({
                success:true,
                student:student
            });
        }
    }catch(e){
        response.status(500).json({
            success:false,
            message:e.message
        })
    }
}

exports.UpdateStudent=async (request,response)=>{
    try{
    const UpdateStudent=await StudentDetails.findByIdAndUpdate(request.params.id,request.body,{new:true});
    response.status(201).json({
        success:true,
        UpdateStudent:UpdateStudent,
        message:"Student Data Updated"
    })
}catch(e){
    response.status(500).json({
        success:false,
        message:e.message
    });
}
}

exports.deleteStudent=async(request,response)=>{
    try{
    await StudentDetails.findByIdAndDelete(request.params.id);
    response.status(200).json({
        success:true,
        message:'student detail is deleted'
    })
}catch(e){
    response.status(500).json({
        success:false,
        message:e.message
    })
}
}