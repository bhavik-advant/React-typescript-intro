// import React from 'react';
// import logo from './logo.svg';
// import { useState } from 'react';
import './App.css';
import NewTodo from './components/NewTodo';
import Todos from './components/Todos';
// import Todo from './models/todo';
import TodosContextProvider from './store/todos-context'
function App() {


  // const todos = [
  //   new Todo('Learn React'),
  //   new Todo('Learn typescript'),
  // ]

  return (
    <TodosContextProvider>
      <NewTodo />
      <Todos />
    </TodosContextProvider>
  );
}

export default App;
