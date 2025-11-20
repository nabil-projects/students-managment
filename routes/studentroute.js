import {Router}from"express";
import { createstudent, deleteStudent } from "../controllers/studentController.js";
const route = Router();
route.post("/student",createstudent)
route.delete("/student/:idstring",deleteStudent)
export default route;