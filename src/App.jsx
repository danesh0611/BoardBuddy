import React from 'react'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import Footer1 from './components/Footer1'
import Navbar from './components/Navbar'
import SubjectPage from './pages/SubjectPage'
import Subjectdashboard from './pages/Subjectdashboard'
import Pyqpapers from './pages/Pyqpapers'

function App() {
 
  return (
    <>
    <div  className="flex  flex-col min-h-screen">
    <Navbar />
    <main className=" flex flex-col flex-1">
    <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/subjects" element={<SubjectPage/>}/>
    <Route path="/subjects/:subject" element={<Subjectdashboard/>}/>
    <Route path="/subjects/:subject/pyq-papers" element={<Pyqpapers/>}/>
  </Routes>
  </main>
    <Footer1/>
    </div>
    </>
   
  )
}

export default App
