import React, { useState } from 'react'
import Navbar from './Components/Header/Navbar'
import MainLayout from './Components/MainLayout/MainLayout'
import { Route, Routes } from 'react-router-dom'
import Home from '../src/Components/HomePage/Home'
import About from './Components/AboutPage/About'
import Project from './Components/ProjectPage/Project'
import Skills from './Components/SkillsPage/Skills'
import { Helmet, HelmetProvider } from 'react-helmet-async';
// import icon for skills


const App = () => {




  return (
    <div>
      <HelmetProvider></HelmetProvider>
      <Navbar />
      <Routes>

        <Route path='/' element={<MainLayout />} />
        <Route path='/about' element={<About />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/project' element={<Project />} />
      </Routes>

    </div>
  )
}

export default App