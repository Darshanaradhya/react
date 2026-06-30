import React from 'react';

// 1. The Child Component (The Lego Brick)
function UserProfile({ name, role, hobby }) {
  
  // Event handler for the click event
  function handleHello() {
    alert(`Hi, I am ${name} and my hobby is ${hobby}!`);
  }

  return (
    <div style={{ border: "2px solid #646cff", padding: "15px", margin: "15px", borderRadius: "8px" }}>
      <h3>Name: {name}</h3>
      <p className="role-text"><strong>Role:</strong> {role}</p>
      <p><strong>Hobby:</strong> {hobby}</p>
      
      {/* Passing the function reference to onClick */}
      <button onClick={handleHello}>Say Hello</button>
    </div>
  );
}

// 2. The Parent Component
function App() {
  return (
    <>
      <h1>Developer Dashboard</h1>
      <hr />
      
      {/* Rendering the component twice with different dataset props */}
      <UserProfile 
        name="Darshan" 
        role="Front-end Developer" 
        hobby="Playing cricket" 
      />
      
      <UserProfile 
        name="Alex" 
        role="UI/UX Designer" 
        hobby="Watching mystery movies" 
      />
    </>
  );
}

export default App;