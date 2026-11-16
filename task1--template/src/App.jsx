import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
 //import './App.css'

import React from 'react';
import Navbar from './components/Navbar';

function App() {
  return(
  <div>
    <Navbar/>
    <p>Home component </p>
  </div>
);
}

export default App;