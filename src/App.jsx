import './App.css';
import CounterReducer from './CounterReducer';
import SimpleCallback from './SimpleCallback';
import { ThemeProvider, ThemeComponent } from './ThemeContext';

function App() {
  return (
    <div className="app-container">
      <SimpleCallback />
      <CounterReducer />
      <ThemeProvider>
        <ThemeComponent />
      </ThemeProvider>
    </div>
  );
}

export default App;