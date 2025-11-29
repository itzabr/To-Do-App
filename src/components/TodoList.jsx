// Import useContext to access todos from the global context
import { useContext } from "react";

// Import the TodoContext so we can read the list of todos
import { TodoContext } from "../context/TodoContext";

// Import the TodoItem component that will display each single todo
// (we will create it in the next step)
import TodoItem from "./TodoItem";

const TodoList = () => {
  
  // Extract the todos array from context
  // This gives us the complete list of all todos the user added
  const { todos } = useContext(TodoContext);

  return (
    <div style={{ marginTop: "20px" }}>
      
      {/* If no todos exist, show a message */}
      {todos.length === 0 ? (
        <p>No todos added yet...</p>
      ) : (
        // If todos exist, map through all todos and show TodoItem for each
        todos.map((todo) => (
          // Key is required so React can track each element efficiently
          <TodoItem key={todo.id} todo={todo} />
        ))
      )}
    </div>
  );
};

export default TodoList;
