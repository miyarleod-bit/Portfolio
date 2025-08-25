import React from "react";
function Header() {
  return (
    <div className="flex items-center justify-center gap-4">
      <img
        src="src\assets\profile.jpg"
        className="rounded-full h-12 w-12 shadow-md shadow-red-500 object-cover "
      ></img>
      <h1 className="text-3xl text-center">DayaDraws</h1>
    </div>
  );
}
export default Header;
