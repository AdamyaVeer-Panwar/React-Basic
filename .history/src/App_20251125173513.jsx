import React from 'react'
import User from './user.jsx'
import Card from './Card.jsx'

const App = () => {

  const arr = [10,20,30,40,50];

  return (
    <div className="parent">

            
            <User name={arr[0]}/>
             <User name={arr[1]}/>
              <User name={arr[3]}/>
            
    </div>
  )
}

export default App
