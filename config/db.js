import mongoose from "mongoose";
const dbconnexion = process.env.DATABASE_CONNECTION_SRING;
const database = mongoose.connect(dbconnexion,{
    useNewUrlParser: true,
    useUnifiedTopology:true
})
.then(()=> console.log("Database connected successfully"));
export default database;