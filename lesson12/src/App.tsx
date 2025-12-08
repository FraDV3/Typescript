import Heading from './components/Heading';
import { Section } from './components/Section';
import Counter from './components/Counter';
import List from './components/List';

import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Heading title='Hello World!' />
      <Section title='Different Title.'>This is my Section.</Section>
      <Counter setCount={setCount}> Count is: {count}</Counter>
      <List
        items={['Item 1', 'Item 2', 'Item 3']}
        render={(item: string) => <span className='bold'>{item}</span>}
      />
    </>
  );
}

export default App;
