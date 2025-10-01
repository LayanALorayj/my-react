import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="center">
      <h3 className="click">number of click: {count}</h3>
      <button type="reset" className="btn btn-secondary" onClick={() => setCount(count + 1)}>click</button>
    </div>
  );
}

