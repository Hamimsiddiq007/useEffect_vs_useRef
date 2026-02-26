import React, { useRef, useState } from 'react'

const App = () => {
  const [isOpen, setIsOpen] = useState(false)

  console.log(isOpen);
  

  const handleOpen = () => {
    setIsOpen(!isOpen)
  }

 const openRef = useRef(null)

const handleRef = () => {
  if (openRef.current.style.display === "none") {
    openRef.current.style.display = "block"
  } else {
    openRef.current.style.display = "none"
  }
}


  return (
    <div>

      <div className="main">
        {/* useEffect uses */}
      <div className="menu">
        <h1>UseEffect</h1>
        <button onClick={handleOpen}>{isOpen ? 'Close' : 'Open'}</button>
        {
          isOpen &&
          <ul>
          <li>Home</li>
          <li>About</li>
          <li>Service</li>
          <li>Contact</li>
        </ul>
        }
      </div>

      {/* useRef uses */}
      <div className="menu">
        <h1>UseRef</h1>
        <button onClick={handleRef}>Open</button>
        <ul ref={openRef} style={{ display: "none" }}>
          <li>Home</li>
          <li>About</li>
          <li>Service</li>
          <li>Contact</li>
        </ul>
      </div>
      </div>

    </div>
  )
}

export default App
