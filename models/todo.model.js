import { Schema,model } from "mongoose";

const todoSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        default:false
    }
})


const Todo = model("todo",todoSchema);

export default Todo;