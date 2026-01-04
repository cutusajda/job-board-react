import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import JobsOpening from './Components/JobsOpening'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <JobsOpening/>
    </>
  )
}

export default App
