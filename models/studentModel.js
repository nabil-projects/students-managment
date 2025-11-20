import mongoose, { Schema } from 'mongoose';
const studentSchema = new mongoose.Schema(
    {
        name:{
            type:String,required:true
        },
        age:{
            type:Number,required:true
        },
        email:{
            type:String,required:true,unique:true
        },
        course:[String]
    }
);



 const Student = mongoose.model('students',studentSchema)
 export default Student;