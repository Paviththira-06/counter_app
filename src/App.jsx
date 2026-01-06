
import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-900 text-black">
      <h1 className="text-4xl font-bold text-white mb-6">Simple Counter App</h1>

      <p className="text-2xl mb-6">Current Count: <span className="font-semibold">{count}</span></p>

      <div className="flex space-x-4">
        <button
          onClick={() => setCount(count + 1)}
          className="px-6 py-2 bg-white text-black rounded-lg shadow hover:bg-gray-200 transition"
        >
          Increment
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="px-6 py-2 bg-white text-black rounded-lg shadow hover:bg-gray-200 transition"
        >
          Decrement
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-6 py-2 bg-white text-black rounded-lg shadow hover:bg-gray-200 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;

