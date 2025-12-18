import axios from 'axios';
import React, { useState } from 'react';

const HTTPAxiosMethod = () => {
  const [user, setUser] = useState([]);
  const [resMessage, setResMessage] = useState('');
  const [errMessage, setErrMessage] = useState('');

  const fetchData = () => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        setUser(res.data);          // array of users
        setResMessage('Fetched all users successfully');
        setErrMessage('');
      })
      .catch((err) => {
        console.log(err);
        setErrMessage('Error fetching all users');
        setResMessage('');
      });
  };

  const fetchSingle = () => {
    axios
      .get('https://jsonplaceholder.typicode.com/users/4')
      .then((res) => {
        setUser([res.data]);        // wrap single user in array
        setResMessage('Fetched single user successfully');
        setErrMessage('');
      })
      .catch((err) => {
        console.log(err);
        setErrMessage('Error fetching single user');
        setResMessage('');
      });
  };

  const postData = () => {
    const newData = {
      name: 'Ankita',
      username: 'Ankita11',
      email: 'ankita5@gmail.com',
    };

    axios
      .post('https://jsonplaceholder.typicode.com/users', newData)
      .then((res) => {
        console.log(res.data);
        setResMessage('User added successfully');
        setErrMessage('');
      })
      .catch((err) => {
        console.log(err);
        setErrMessage('Error adding user');
        setResMessage('');
      });
  };
  const PutData=()=>{
    const updateData ={
      name: 'Ankita',
      username: 'Ankita11',
      email: 'ankita5@gmail.com',
    }
    axios
    .post("https://jsonplaceholder.typicode.com/users/6",updateData)
    .then(res=>{
         console.log(res.data);
        setResMessage('User added successfully');
        setErrMessage('');
    })
    .catch((err) => {
        console.log(err);
        setErrMessage('Error adding user');
        setResMessage('');
      });
  }

  return (
    <div>
      <button onClick={fetchData}>Fetch All Users</button>
      <button onClick={fetchSingle}>Fetch Single User</button>
      <button onClick={postData}>Add New User</button>
      <button onClick={PutData}>Update Data</button>
      {resMessage && <p style={{ color: 'green' }}>{resMessage}</p>}
      {errMessage && <p style={{ color: 'red' }}>{errMessage}</p>}

      <ul>
        {user.map((item) => (
          <li key={item.id}>
            ID: {item.id} <br />
            Name: {item.name} <br />
            Username: {item.username} <br />
            Email: {item.email} <br />
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HTTPAxiosMethod;