import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home'
import InterviewUI from './pages/Interviewpage'
import Feedback from "./pages/Feedback";
import './App.css'

function App() {
  
  return (
       <Routes>
       <Route path="/" element={<Home />} />
      <Route path="/InterviewUI" element={<InterviewUI />} />
      <Route path="/feedback" element={<Feedback />} />
    </Routes>
  )
}

export default App
