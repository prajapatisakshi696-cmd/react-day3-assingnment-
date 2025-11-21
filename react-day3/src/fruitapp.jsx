import React, { useState } from "react";

export default function FruitApp() {
  const fruits = ["Apple", "Banana", "Mango", "Avocado", "Orange"]; 
  const [list, setList] = useState(fruits);

  function filterA() {
    setList(prev => prev.filter(f => f.toLowerCase().startsWith("a")));
  }

  function resetList() {
    setList(fruits);
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-3">My Favorite Fruits</h2>

      <div className="flex gap-2 mb-3">
        <button onClick={filterA} className="px-3 py-1 rounded bg-blue-600 text-white">Show A Fruits</button>
        <button onClick={resetList} className="px-3 py-1 rounded bg-gray-100">Reset</button>
      </div>

      {list.length === 0 ? (
        <div className="text-gray-600">No fruits found</div>
      ) : (
        <ul className="list-disc pl-5">
          {list.map((f, index) => (
            <li key={f + index}>{f}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
