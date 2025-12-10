import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from 'react';

import './App.css';

type fibFunc = (n: number) => number;

const fib: fibFunc = (n) => {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
};

function App() {
  const [count, setCount] = useState<number>(0);

  const inputRef = useRef<HTMLInputElement>(null)

  
  useEffect(() => {
    // effect
    console.log(inputRef?.current)
    console.log(inputRef?.current?.value)
    console.log('mounting');

    return () => {
      // cleanup
      console.log('unmounting');
    };
  }, []);

  const addTwo = useCallback(
    (): void => setCount((prev) => prev + 2),
    []
  );

  const myNum: number = 13;

  const fibResult = useMemo<number>(() => fib(myNum), [myNum]);

  return (
    <>
      <div className='App'>
        <h1>{count}</h1>
        <button onClick={() => setCount((prev) => prev - 1)}>Sub</button>
        <button onClick={() => setCount((prev) => prev + 1)}>Add</button>
        <button onClick={addTwo}>Add2</button>
        <h2>{fibResult}</h2>
        <input ref={inputRef} type="text" />
      </div>
    </>
  );
}

export default App;
