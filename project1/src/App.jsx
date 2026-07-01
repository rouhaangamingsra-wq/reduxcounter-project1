import React, { useState } from 'react';


function App() {

  const [count, setCount] = useState(0);
return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial, sans-serif' , backgroundColor: '#a02b2b', padding: '20px', borderRadius: '10px', width: '300px', margin: 'auto' , boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'}}>
      <h1>Counter: {count}</h1>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => setCount(count + 1)} style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '10px 20px', fontSize: '16px', cursor: 'pointer'  }}>Increment</button>
        <button onClick={() => setCount(count - 1)} style={{ backgroundColor: '#f44336', color: 'white', border: 'none', padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>Decrement</button>
        <button onClick={() => setCount(0)} style={{ backgroundColor: '#ff9800', color: 'white', border: 'none', padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>Resert</button>
      </div>
    </div>
  );
}

export default App;