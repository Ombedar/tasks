import React, { useState } from 'react';
import ChildComponent from './ChildComponent';

function ParentComponent() {
  const [userName, setUserName] = useState('John Doe');

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Parent Component</h1>
      <ChildComponent name={userName} />
    </div>
  );
}

export default ParentComponent;
