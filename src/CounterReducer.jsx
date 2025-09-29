import React, { useReducer } from 'react';
import './App.css';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      throw new Error('Ação desconhecida');
  }
}

function CounterReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="container">
      <h1>Contador com useReducer</h1>
      <p>
      <img className="image" src="reducer.png" />
      </p>
      <h1>Contagem: {state.count}</h1>
      <div className="button-group">
        <button className="primary" onClick={() => dispatch({ type: 'increment' })}>
          Incrementar
        </button>
        <button className="secondary" onClick={() => dispatch({ type: 'decrement' })}>
          Decrementar
        </button>
        <button className="tertiary" onClick={() => dispatch({ type: 'reset' })}>
          Resetar
        </button>
      </div>
    </div>
  );
}

export default CounterReducer;