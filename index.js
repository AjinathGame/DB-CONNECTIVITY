import express from 'express';
import { config } from 'dotenv';
config();

const app = express();
const PORT = process.env.PORT || 3000;
import connectDB from './config/connectdb.js';
import Todo from './models/todo.model.js';


app.get("/todo", async (req,res) =>{
    let todo = await Todo.find();

    console.log(todo);
    
})

app.get("/health",(req, res) =>{
    return res.status(200).json({data:null, message:"Service is healthy" });
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});