import React from 'react';

function Child({ onInputChange }) {
  return (
    <div>
      <h3>Child Component</h3>
      <input
        type="text"
        placeholder="Type something"
        onChange={(e) => onInputChange(e.target.value)}
      />
    </div>
  );
}

export default Child;
