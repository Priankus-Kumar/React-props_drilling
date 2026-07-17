import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Usercard from "./components/Usercard";
import Form from "./components/Form";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);
  const [updatedata, setupdateData] = useState(null);

  const handleDelete = (email) => {
    setUsers((prev) => prev.filter((u) => u.email !== email));
  };

  return (
    <div className="p-2 h-screen flex flex-col gap-4">
      <Navbar setToggle={setToggle} />
      {toggle ? (
        <div className="flex gap-5">
          {users.map(function (element,index) {
            return (
              <Usercard
              
                key={index}
                users={element}
                setToggle={setToggle}
                deleteUser={handleDelete}
                setupdateData={setupdateData}
              />
            );
          })}
        </div>
      ) : (
        <div className="h-[70%]">

          <Form
            setUsers={setUsers}
            setupdateData={updatedata}
            setToggle={setToggle}
          />
        </div>
      )}
    </div>
  );
};

export default App;
