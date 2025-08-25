import React from "react";

function Navbar() {
  return (
    <nav className="bg-red-500 text-2xl rounded-full">
      <ul className="flex items-center justify-around  m-2 *:active:bg-black *:active:text-white transition-colors *:shadow-md *:px-3 *:rounded-full">
        <div className="flex items-center justify-center gap-4">
        <img src="src\assets\profile.jpg" className="rounded-full h-14 w-14 p-1 object-cover ">
        </img>
        <h1 className="text-3xl text-center">DayaDraws</h1>
        </div>
        <li  className="hover:bg-red-400 transition-colors p-1"> Home</li>
        <li className="hover:bg-red-400 transition-colors p-1"> About</li>
        <li className="hover:bg-red-400 transition-colors p-1"> Other</li>
      </ul>
    </nav>
  );
}
export default Navbar;
