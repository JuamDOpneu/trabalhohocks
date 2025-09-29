import React, { useState, useCallback } from 'react';
import './App.css';

function SimpleCallback() {
  const [message, setMessage] = useState('');

  const handleChange = useCallback((event) => {
    setMessage(event.target.value);
  }, []);

  return (
    <div className="container">
      <h1>Exemplo Simples com useCallback</h1>
    <img className= "image" src="callback.png"/>
    
      <input
        type="text"
        value={message}
        onChange={handleChange}
        placeholder="Digite uma mensagem"
        className="input"
      />
      <h1>Mensagem: {message}</h1>
    </div>
  );
}

export default SimpleCallback;