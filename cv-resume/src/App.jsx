import './App.css'
import LeftContainer from './LeftContainer'
import RightContainer from './RightContainer'
import { useState } from 'react'

function App() {
  const [] = useState();

  return (
    <div className='app'>
      <LeftContainer />
      <RightContainer/>
    </div>
  )
}

export default App
