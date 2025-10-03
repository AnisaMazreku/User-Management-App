import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <span className="font-bold text-lg">MyApp</span>
      <div className="space-x-4">
        <button className="hover:bg-blue-500 px-3 py-1 rounded">Home</button>
        <button className="hover:bg-blue-500 px-3 py-1 rounded">About</button>
        <button className="hover:bg-blue-500 px-3 py-1 rounded">Contact</button>
      </div>
    </nav>
  );
}
