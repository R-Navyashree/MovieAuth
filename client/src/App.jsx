import { useState } from 'react'
import './index.css'
import AuthForm from './components/AuthForm'

function App() {
  return (
    <div className="container">
      <h1 className="logo">BOOKY</h1>
      <AuthForm />
    </div>
  )
}

export default App
