import React, { useState } from "react";
import TodoContext from "./TodoContext";
import useLocalStorage from "./useLocalStorage";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import FilterBar from "./FilterBar";

const TodoApp = () => {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");

  const addTodo = (task) => {
    const newTodo = { id: Date.now(), task, completed: false };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo }}>
     <div
  style={{
    maxWidth: "500px",
    margin: "50px auto",
    textAlign: "center",
    padding: "20px",
    borderRadius: "15px",
    backgroundColor: "#fff5f5", // light pink card background
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  }}
>

      
        <h1 style={{ marginBottom: "20px" }}>My Advanced To-Do App</h1>
        <TodoForm />
        <FilterBar filter={filter} setFilter={setFilter} />
        <TodoList todos={filteredTodos} />
      </div>
    </TodoContext.Provider>
  );
};

export default TodoApp;
