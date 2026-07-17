import React, { use } from "react";

const Usercard = ({users, deleteUser,setupdateData,setToggle}) => {
  return (
    <div className=" p-4 border-black  border-2 rounded">
      <div className="h-60 flex items-center justify-center ">
        <img
          src={users.imageurl}
          alt=""
          className="object-contain h-full"
        />
      </div>
      <div>
        <p>Name: {users.name} </p>
        <p>Email: {users.email} </p>
        <p>Mobile: {users.mobile} </p>
      </div>
      <div className="flex justify-between  gap-4 text-xl">
        <button className="bg-yellow-300 font-bold px-2 py-1 rounded cursor:pointer"
          onClick={()=>{
            setupdateData(users)
            setToggle((prev)=>!prev)
          }}
        >
          Update
        </button>
        <button
          className="bg-red-900 font-bold px-2 py-1 rounded text-white cursor-pointer"
          onClick={() => deleteUser(users.email)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Usercard;
