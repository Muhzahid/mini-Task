import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProjectList from './pages/ProjectList'
import ProjectDetails from './pages/ProjectDetails'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ProjectList />} />
        <Route path='/projects/:id' element={<ProjectDetails />} /> {/* ✅ fixed spelling */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
