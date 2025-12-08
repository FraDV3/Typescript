import { useState, useEffect, useCallback } from 'react';

import './App.css';

interface User {
  id: number;
  username: string;
}

function App() {
  const [count, setCount] = useState<number>(0);
  const [users, setUsers] = useState<User[] | null>(null);

  useEffect(() => {
    // effect
    console.log('mounting');
    console.log('Users: ', users);

    return () => {
      // cleanup
      console.log('unmounting');
    };
  }, [users]);

  const addTwo = useCallback(() => setCount((prev) => prev + 2), []);

  return (
    <>
      <div className='App'>
        <h1>{count}</h1>
        <button onClick={() => setCount((prev) => prev - 1)}>Sub</button>
        <button onClick={() => setCount((prev) => prev + 1)}>Add</button>
        <button onClick={addTwo}>Add2</button>
      </div>
    </>
  );
}

export default App;
