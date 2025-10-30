import React, { useState } from 'react';
import axios from 'axios';

function Signup() {
  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '' 
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData, 
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { 
      const response = await axios.post(
        'http://localhost:8000/api/register/', 
        formData,
        {
          headers: {
            'Content-Type': 'application/json',
          }
        }
      ); 
      setMessage('Registration successful!');
      // Clear form after successful registration
      setFormData({ username: '', email: '', password: '' });
    } catch (error) {
      console.error('Registration error:', error);
      
      // Handle different error scenarios
      if (error.response?.data) {
        // Django validation errors
        const errorData = error.response.data;
        if (errorData.username) {
          setMessage(`Username error: ${errorData.username}`);
        } else if (errorData.email) {
          setMessage(`Email error: ${errorData.email}`);
        } else if (errorData.password) {
          setMessage(`Password error: ${errorData.password}`);
        } else {
          setMessage('Registration failed: ' + JSON.stringify(errorData));
        }
      } else {
        setMessage('Registration failed: ' + error.message);
      }
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input 
          name="username" 
          placeholder="Username" 
          value={formData.username} 
          onChange={handleChange} 
          required 
        />
        <input 
          name="email" 
          type="email"
          placeholder="Email" 
          value={formData.email} 
          onChange={handleChange} 
          required 
        />
        <input 
          name="password" 
          type="password" 
          placeholder="Password" 
          value={formData.password} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">Sign Up</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Signup;