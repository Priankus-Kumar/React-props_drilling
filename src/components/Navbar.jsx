import React from "react";

const Navbar = ({ setToggle }) => {
  return (
    <div>
      <div className="flex items-center justify-between p-4 bg-black rounded-2xl">
        <div>
          <p className="text-2xl text-white font-bold">Props-Drilling-React</p>
        </div>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded text-xl cursor-pointer font-semibold"
          onClick={() => setToggle((prev) => !prev)}
        >
          Create User
        </button>
      </div>
    </div>
  );
};

export default Navbar;
