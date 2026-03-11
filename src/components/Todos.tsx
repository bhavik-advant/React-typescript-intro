import React from "react";
// import Todo from "../models/todo";
import TodoItems from "./TodoItems";
import classes from './Todos.module.css'
import { useContext } from "react";
import { TodosContext } from '../store/todos-context' 

const Todos : React.FC = () => {
    const todosCtx = useContext(TodosContext);
    return (
        <ul className={classes.todos}>
            {todosCtx.items.map((item)=>
                //  <li key={item.id}>{item.text}</li>
                <TodoItems key={item.id} text={item.text} onRemoveTodo={todosCtx.removeTodo.bind(null , item.id)}/>
                 )}
        </ul>
    )
}

export default Todos;