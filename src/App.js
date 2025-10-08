import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import AnimeListPage from './pages/AnimeListPage';
import About from './pages/About';
import NavBar from './components/NavBar';
import Error from './pages/Error';
import AppRouter from './components/AppRouter';

function App() {

  return (
    <div>
      <AppRouter />
    </div>
  );
}

export default App;



