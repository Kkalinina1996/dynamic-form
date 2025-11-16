// src/App.jsx

import React from 'react';
// Import the component from its new path
import DynamicForm from './components/DynamicForm/DynamicForm.jsx'; 
import './App.css'; // Your global styles

function App() {
  return (
    <div className="App" style={{ textAlign: 'center', padding: '20px 0' }}>
      <h1>React Dynamic Form Example</h1>
      
      {/* Render the form component */}
      <DynamicForm />
      
    </div>
  );
}

export default App;