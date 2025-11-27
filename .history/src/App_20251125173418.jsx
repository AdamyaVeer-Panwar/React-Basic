import React from 'react'
import User from './user.jsx'
import Card from './Card.jsx'

const App = () => {

  const arr = [10,20,30,40,50];
  
  return (
    <div className="parent">

            
            <User name='Adamya'/>
             <User name='Rudraksh'/>
              <User name='Shaurya'/>
            
    </div>
  )
}

export default App
