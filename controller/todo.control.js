import Todo from '../models/todo.model.js';
//get all todos controller

const gettodo = async (req, res) => {
    try {
        let alltodos = await todo.find();
        return res.json({ data: alltodos, message: "todo fetched successfully", success: true })
    } catch (error) {
        return res.json({ data: null, message: error.message, success: false })
    }
}

//add todo controller
const addTodo = async (req, res) => {
    try {
        let {title, description} = req.body;

        if(!title || !description){
            return res.status(400).json({data:null, message:"Title and Description are required"});
        }

        let addtodo = await Todo.create({title, description});
        await addtodo.save();
        return res.status(201).json({data:addtodo, message:"Todo added successfully"});

    } catch (error) {
        return res.status(500).json({data:null, message:"Internal Server Error"});
    }
}

//finde todo by id controller

const findedtodo = async (req, res) => {
    try {
        let {id} = req.params;

        if(!id){
            return res.status(400).json({data:null, message:"Todo id is required"});

        }

        let getTodo = await Todo.findById(id);
           await getTodo.save();
       
        return res.status(200).json({data:getTodo, message:"Todo fetched successfully"});
    } catch (error) {
        return res.status(500).json({data:null, message:"Internal Server Error"});
    }
}

// update todo controller

const updateTodo = async (req, res) => {
    try {
        let {id} = req.params;

        if(!id){
            return res.status(400).json({data:null, message:"Todo id is required"});
        }

        let updateTodo = await Todo.findById(id);
         updateTodo.completed = !updateTodo.completed;
         await updateTodo.save();

        return res.status(200).json({data:updateTodo, message:"Todo updated successfully"});
    } catch (error) {
        return res.status(500).json({data:null, message:"Internal Server Error"});
    }
}

//delete todo controller

const deleteTodo = async (req, res) => {
    try {
        let {id} = req.params;
        if(!id){
            return res.status(400).json({data:null, message:"Todo id is required"});
        }

        let deleteTodo = await Todo.findByIdAndDelete(id);
        return res.status(200).json({data:deleteTodo, message:"Todo deleted successfully"});
    } catch (error) {
        return res.status(500).json({data:null, message:"Internal Server Error"});
    }
}
export { addTodo , gettodo, findedtodo, updateTodo, deleteTodo };
