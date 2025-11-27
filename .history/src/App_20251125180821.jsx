import React from 'react'
import User from './user.jsx'
import Card from './Card.jsx'

const App = () => {

  const arr = [10,20,30,40,50];

  return (
    <div className="parent">

      {arr.map(function(abs){
        return <h1> {elem*2} </h1>
      })}
            
    </div>
  )
}

export default App
