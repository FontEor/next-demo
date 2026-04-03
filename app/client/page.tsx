import { useEffect, useState } from "react";
export default function ServerPage() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log(document, window);
  }, []);
  return (
    <div>
      <h1>Server Page</h1>
      <button onClick={() => setCount(count + 1)}>点击</button>
      <p>{count}</p>
    </div>
  );
}
