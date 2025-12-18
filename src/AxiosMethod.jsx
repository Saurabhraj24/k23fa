import axios from "axios";
import React, { useState } from "react";

const AxiosMethod = () => {

  const [users, setUsers] = useState([]);

  
  const fetchUsers = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  };
 const deleteUser = (id) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        setUsers(users.filter(user => user.id !== id));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Axios GET Method Example (TABLE)</h2>

      <button onClick={fetchUsers}>
        Fetch Users
      </button>

      <br /><br />

      {users.length > 0 && (
        <table border="1" cellPadding="10" width="80%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>DELETE</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>

                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>

                <td>
                  <button 
                    onClick={() => deleteUser(user.id)}
                    style={{ color: "red" }}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
      
    </div>
  );
};

export default AxiosMethod;
