import { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <ChildA setCount1={setCount} />
      <ChildB count1={count} />
    </div>
  );
}

function ChildA(props) {
  const handleClick = () => {
    props.setCount1(prev => prev + 1);
  };

  return <button onClick={handleClick}>Increment</button>;
}

function ChildB(props) {
  return <h1>Count start: {props.count1}</h1>;
}

function App() {
  return <Parent />;
}

export default App;
