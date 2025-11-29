import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
  const { deleteTodo, toggleTodo, editTodo } = useContext(TodoContext);

  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  const handleSave = () => {
    if (editedText.trim() === "") return;
    editTodo(todo.id, editedText);
    setIsEditing(false);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "12px",
        background: "#ffffff",
        padding: "10px",
        borderRadius: "6px",
        boxShadow: "0 0 5px rgba(0,0,0,0.1)",
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        style={{ marginRight: "10px" }}
      />

      {isEditing ? (
        <input
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          style={{
            flex: 1,
            padding: "6px",
            marginRight: "10px",
          }}
        />
      ) : (
        <span
          style={{
            flex: 1,
            textDecoration: todo.completed ? "line-through" : "none",
            color: todo.completed ? "gray" : "black",
          }}
        >
          {todo.text}
        </span>
      )}

      {isEditing ? (
        <button
          onClick={handleSave}
          style={{
            marginRight: "10px",
            backgroundColor: "green",
            color: "white",
            padding: "6px",
            borderRadius: "4px",
          }}
        >
          Save
        </button>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          style={{
            marginRight: "10px",
            backgroundColor: "#ffc107",
            padding: "6px",
            borderRadius: "4px",
          }}
        >
          Edit
        </button>
      )}

      <button
        onClick={() => deleteTodo(todo.id)}
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "6px",
          borderRadius: "4px",
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
