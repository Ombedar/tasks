import React, { useState } from 'react';
import Child from './Child.jsx';

function Parent() {
  const [childInput, setChildInput] = useState('');

  return (
    <>
   
    <div style={{ textAlign: 'center' }}>
      <h2>Parent Component</h2>
      <Child onInputChange={setChildInput} />
      <p><strong>Value from Child:</strong> {childInput}</p>
    </div>
     </>
  );
}

export default Parent;
