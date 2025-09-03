import React from 'react';
import ParentComponent from './ParentComponent';
import CounterParent from './CounterParent';
function App() {
  return (
    <div>
      <ParentComponent />
      <hr />
      <CounterParent />
    </div>
  );
}

export default App;
