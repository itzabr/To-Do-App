// Import useState for controlling the input box
// Import useContext to access the TodoContext
import { useState, useContext } from "react";

// Import the TodoContext so we can call addTodo from it
import { TodoContext } from "../context/TodoContext";

const TodoInput = () => {

  // Create a local state variable to store text typed by the user
  // 'text' contains the current value
  // 'setText' updates it
  const [text, setText] = useState("");

  // Extract addTodo function from the context
  // This allows us to add new items to the global todo list
  const { addTodo } = useContext(TodoContext);

  // Function to handle form submission
  // Purpose: when user clicks "Add", call addTodo(text)
  const handleAdd = () => {
    // If input box is empty, do nothing
    if (text.trim() === "") return;

    // Call the context function to add a new todo
    addTodo(text);

    // Clear the input box after adding
    setText("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      {/* Controlled input: its value comes from state, changes update state */}
      <input
        type="text"
        placeholder="Enter todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />

      {/* Button to add todo */}
      <button
        onClick={handleAdd}
        style={{ padding: "8px 12px", marginLeft: "10px" }}
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;
