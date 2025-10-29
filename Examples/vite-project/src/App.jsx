/* import React, { useState, useEffect } from "react";

export default function App() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) return;

    const timeout = setTimeout(() => {
      setCount(c => c + 1);
    }, 5000);


  }, [count, show]);

  return (
    <div>
      <button onClick={() => setShow(false)}>Unmount Timer Fast</button>
      {show && <div>Count: {count}</div>}
    </div>
  );
}
 */



/* import React from "react";

function Wrapper({ children }) {
  const processedChildren = React.Children.map(children, (child) => {
 
    return <div>** {child}</div>;
  });

  return <div>{processedChildren}</div>;
}

function App() {
  return (
    <Wrapper>
      <div>
        Parent
        <div>
          Child
          </div>
      </div>
      <p>Sibling</p>
    </Wrapper>
  );
}

export default App; */




 import Posts from './Components/Posts/Posts'
function App() { return <Posts />; }
export default App; 

