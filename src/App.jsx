
import { useState } from 'react'
import './App.css'

function App() {

  const [color, setColor] = useState("");


  return (
    <>
      <div className="body">
        <h1>Color Previewer</h1>
        <input type="text" value={color} onChange={(e) => {
          setColor(e.target.value)
        }} />
        <div className='shower' style={{backgroundColor: color}}></div>
        <h3 className='select'>Selected Color: {color}</h3>
      </div>

    </>
  )
}

export default App
