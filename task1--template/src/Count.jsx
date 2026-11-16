import React, { useState } from 'react';

function Count() {
  const [numb, setNumb] = useState(0);
  const [lock, setLock] = useState(true);

  const IncrementClick = () => {
    if (lock) {
      setNumb(numb + 1);
    }
  };

  const decrementClick = () => {
    if (lock) {
      if (numb >= 1) {
        setNumb(numb - 1);
      }
    }
  };

  const Reset = () => {
    if (lock) {
      setNumb(0);
    }
  };

  const loginStatus = () => {
    setLock(!lock);
  };

  return (
    <div>
      <p>Count: {numb}</p>

      <button onClick={IncrementClick}>Increment</button><br />
      <button onClick={decrementClick}>Decrement</button><br />
      <button onClick={Reset}>Reset</button><br />
      <button onClick={loginStatus}>
        {lock ? "Lock" : "Unlock"}
      </button>
    </div>
  );
}

export default Count;