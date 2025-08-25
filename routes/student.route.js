const express=require('express');
const {studentsList , getallData, getStudentByid ,UpdateStudent ,deleteStudent}=require('../controller/student.controller');

const router=express.Router();
router.post('/createData',studentsList);
router.get('/AllstudentsData',getallData);
router.get('/getstudentbyId/:studentId',getStudentByid);
router.put('/updatestudent/:id',UpdateStudent);
router.delete('/deleteStudentdetails/:id',deleteStudent)

module.exports=router;