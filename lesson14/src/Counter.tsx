import { type ChangeEvent, type ReactNode, useReducer } from 'react';

const initState = { count: 0, text: '' };

type REDUCER_ACTION_TYPE = 'INCREMENT' | 'DECREMENT' | 'NEW_INPUT';

type ReducerAction = {
  type: REDUCER_ACTION_TYPE;
  payload?: string;
};

const reducer = (
  state: typeof initState,
  action: ReducerAction
): typeof initState => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    case 'DECREMENT':
      return { ...state, count: state.count - 1 };
    case 'NEW_INPUT':
      return { ...state, text: action.payload ?? ''};
    default:
      throw new Error();
  }
};

type ChildrenType = {
  children: (num: number) => ReactNode;
};

const Counter = ({ children }: ChildrenType) => {
  const [state, dispatch] = useReducer(reducer, initState);

  const increment = () => {
    dispatch({ type: 'INCREMENT' });
  };
  const decrement = () => {
    dispatch({ type: 'DECREMENT' });
  };
  const handleTextInput = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'NEW_INPUT', payload: e.target.value });
  };
  return (
    <>
      <h1>{children(state.count)}</h1>
      <div>
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
      </div>
      <br />
      <input type='text' onChange={handleTextInput} />
      <h3>{state.text}</h3>
    </>
  );
};

export default Counter;
