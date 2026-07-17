import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import LaundrySekarang from './pages/laundrysekarang';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/laundrysekarang" element={<LaundrySekarang />} />
      </Routes>
    </Router>
  );
}

export default App;