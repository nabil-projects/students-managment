import Student from "../models/studentModel.js"
import route from "../routes/studentroute.js"
 const createstudent= async(req,res)=>{
    try{
const newStudent=await Student.create(req.body)
res.json(newStudent)
}catch(error){
    res.json({message:error.message})
}

 }
 const deleteStudent=async(req,res)=>{
    try{
        await Student.findByIdAndDelete(req.params.idstring)
        res.json({message:"Student is deleted"})
    }catch(error){
        res.json({message:error.message})
    }
 }

const getSudentbyid = async (req,res)=> {
    try{
        const student = Student.findById(req.params.idstudent)
        res.json({student})
    } catch(error){
        res.json({message:error.message})
    }
}
export{createstudent,deleteStudent,getSudentbyid};