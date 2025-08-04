import React, { useEffect, useState } from "react";
import { getUsers } from "../api/user.api";
import CardComponent from "./CardComponent";

const MainComponent = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers()
      .then((response) => setUsers(response.data.users))
      .catch((errorGet) => alert(errorGet));
  }, []);
  return (
    <>
    <h1 className="text-[45px] font-bold text-center !p-[30px]">User Card</h1>
      <div className="flex justify-between items-center flex-wrap gap-6">
        {users.map((user, index) => (
          <CardComponent
            key={index}
            image={user.image}
            firstName={user.firstName}
            lastName={user.lastName}
            skill={user.company.title}
            job={user.company.department}
          />
        ))}
      </div>
    </>
  );
};

export default MainComponent;
