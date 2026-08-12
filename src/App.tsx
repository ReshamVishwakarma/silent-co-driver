import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RadioProvider } from './context/RadioContext';
import Landing from './pages/Landing';
import Radio from './pages/Radio';
import Analysis from './pages/Analysis';
import Results from './pages/Results';

export const App: React.FC = () => {
  return (
    <RadioProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/radio" element={<Radio />} />
          <Route path="/analyzing" element={<Analysis />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </Router>
    </RadioProvider>
  );
};

export default App;
