import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todos }) => {
  if (!todos || todos.length === 0) {
    return (
      <p style={{
        color: "#ff6600",           // bright orange for visibility
        fontWeight: "bold",          // bold font
        backgroundColor: "#fff3e0",  // light yellow background
        padding: "10px",
        borderRadius: "5px",
        textAlign: "center",
        border: "1px solid #ffcc99"
      }}>
        No tasks yet. Add something above!
      </p>
    );
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;
