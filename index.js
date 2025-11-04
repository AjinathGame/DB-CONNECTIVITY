import express from 'express';
import { config } from 'dotenv';
config();

const app = express();
const PORT = process.env.PORT || 3000;
import connectDB from './config/connectdb.js';
import { addTodo, deleteTodo, findedtodo, gettodo, updateTodo } from './controller/todo.control.js';

// Middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/gettodo/:id", gettodo);  // Get todo by ID
app.post("/addtodo", addTodo);  // Add new todo
app.get("/findedtodo/:id", findedtodo);  // Find todo by ID
app.patch("/updatetodo/:id", updateTodo);  // Update todo by ID
app.delete("/deletetodo/:id", deleteTodo);  // Delete todo by ID

app.get("/health",(req, res) =>{
    return res.status(200).json({data:null, message:"Service is healthy" });
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});
