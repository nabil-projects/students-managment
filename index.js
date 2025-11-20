import express from 'express';
import database from './config/db.js';
import Student from './models/studentModel.js';
import route from './routes/studentroute.js';
const app = express();
const port = 3000;
app.use(express.json())
app.use(route)
app.get('/',async(req,res)=>{
const students=await Student.find()
res.json(students);
});
app.listen(port,()=>{
    console.log('running...');
})
