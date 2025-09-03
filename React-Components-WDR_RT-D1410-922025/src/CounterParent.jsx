import React, { useState } from 'react';
import CounterChild from './CounterChild';

function CounterParent() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Counter Value: {count}</h1>
      <CounterChild onIncrement={increment} onDecrement={decrement} />
    </div>
  );
}

export default CounterParent;
