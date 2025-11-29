import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoInput from "./components/TodoInput";
import TodoList from './components/TodoList';

const App = () => {
  return (
    <div
      style={{
        maxWidth: "400px",             // Prevents app from stretching too wide
        margin: "40px auto",           // Centers the app
        padding: "20px",               // Adds space inside the box
        backgroundColor: "#18add6ff",    // Light gray background
        borderRadius: "8px",           // Rounded corners
        boxShadow: "0 0 10px rgba(39, 168, 224, 0.1)", // Soft shadow
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Todo App
      </h2>

      <TodoInput />
      <TodoList />
    </div>
  );
};

export default App;
