import React, { useContext } from "react";
import TodoContext from "./TodoContext";

const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useContext(TodoContext);

  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 10px",
        marginBottom: "5px",
        borderRadius: "5px",
        backgroundColor: todo.completed ? "#d9fdd3" : "#e0f7fa", // green for completed, blue for pending
        cursor: "pointer",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
      }}
    >
      <span
        onClick={() => toggleTodo(todo.id)}
        className={todo.completed ? "completed" : ""}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#555" : "#000",
          flexGrow: 1
        }}
      >
        {todo.task}
      </span>
      <button
        onClick={() => deleteTodo(todo.id)}
        style={{
          marginLeft: "10px",
          backgroundColor: "#ff4d4f",
          padding: "5px 10px",
          borderRadius: "5px",
          border: "none",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        Delete
      </button>
    </li>
  );
};

export default TodoItem;
