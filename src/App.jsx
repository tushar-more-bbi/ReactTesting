import React from 'react';
import { Route,Routes } from 'react-router-dom';
import './App.css';
import { HomePage } from './Pages/HomePage';
import { JokePage } from './Pages/JokePage';
import { PageNotFound } from './Pages/PageNotFound';

function App() {
  return (
    <>
     <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/joke' element={<JokePage />}></Route>
        <Route path='*' element={<PageNotFound />}></Route>
     </Routes>
    </>
  );
}

export default App;
