import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Restuarant from './webpage/Restuarant';

const App = () => {
  return (
    <BrowserRouter>
  <Restuarant/>
    </BrowserRouter>
  );
};

export default App;