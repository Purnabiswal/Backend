import mongoose  from "mongoose";

const TodoSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    desc:String,
    isDone:Boolean,
    days:Number
})

const Todo = mongoose.model("Todo", TodoSchema)
export default Todo