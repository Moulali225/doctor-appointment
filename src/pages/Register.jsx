import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';



function Register() {
 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); 

  
  const [specialization, setSpecialization] = useState('');

  const navigate = useNavigate();

 
  const  handleSubmit = async (e) => {
    e.preventDefault(); 

    
    if (!name || !email || !password || !role) {
      alert('Please fill all required fields');
      return;
    }

    try {
      const userCredential  = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, 'users', user.uid), {
        name,             
        email,
        role,
        specialization: role === 'doctor' ? specialization : '',
      });
      alert('Registration successful!');
      
      setName('');
      setEmail(''); 
      setPassword('');
      setRole('patient');
      setSpecialization('patient');
      navigate("/login");
      
    } catch (error) {
      console.error('Error during registration:', error);
      alert('Registration failed. Please try again.');
      
    }

   

  
    
  };

  return (
    <div className='mt-40'>
      <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-lg bg-white">
      <h1 className="text-2xl font-bold text-center mb-6">Register</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
       
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded"
        />

       
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
        />

        
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded"
        />

       
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>

       
        {role === 'doctor' && (
          <input
            type="text"
            placeholder="Enter specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="w-full border p-2 rounded"
          />
        )}

       
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
    </div>
  );
}

export default Register;
