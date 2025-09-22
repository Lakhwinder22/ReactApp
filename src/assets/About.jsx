import React, { use, useEffect, useState } from "react";

const About = () => {
  const [count, setCount] = useState(0);
  const [newcount, setNewcount] = useState(0);
  useEffect(() => {
    setNewcount(() => count * 3);
  }, [count]);
  return (
    <div>
      <p> {count}</p>
      <p> {newcount}</p>
      <button onClick={() => setCount((c) => c + 1)}>Change</button>
    </div>
  );
};

export default About;
