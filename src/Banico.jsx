import { useState } from 'react';
import './Banico.css';
export default function Banico() {
 const [nameInput, setNameInput] = useState('');
 const [emailInput, setEmailInput] = useState('');
 const [users, setUsers] = useState([]);
 const addUser = () => {
   const trimmedName = nameInput.trim();
   const trimmedEmail = emailInput.trim();
   if (trimmedName === '' || trimmedEmail === '') return;
   const newUser = { name: trimmedName, email: trimmedEmail };
   setUsers([...users, newUser]);
   // clear inputs
   setNameInput('');
   setEmailInput('');
 };
 const removeLastUser = () => {
   setUsers(users.slice(0, users.length - 1));
 };
 const inputStyle = {
   border: 'solid black 1px',
   padding: '5px',
   width: '150px',
   marginBottom: '10px'
 };
 return (
<div style={{ border: '1px solid black', padding: '20px', width: '400px', margin: '20px auto' }}>
<h1 style={{ textAlign: 'center' }}>User List</h1>
<div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '10px' }}>
<input
         type="text"
         placeholder="Name"
         style={inputStyle}
         value={nameInput}
         onChange={(e) => setNameInput(e.target.value)}
       />
<input
         type="email"
         placeholder="Email"
         style={inputStyle}
         value={emailInput}
         onChange={(e) => setEmailInput(e.target.value)}
       />
</div>
<div style={{ textAlign: 'center', marginBottom: '20px' }}>
<button onClick={addUser}>Add User</button>
<button onClick={removeLastUser} style={{ marginLeft: '10px' }}>Remove Last User</button>
</div>
<div>
       {users.map((user, index) => (
<div
           key={index}
           style={{
             border: '1px solid gray',
             padding: '10px',
             marginBottom: '10px',
             textAlign: 'center'
           }}
>
<h3>{user.name}</h3>
<p>{user.email}</p>
</div>
       ))}
</div>
</div>
 );
}