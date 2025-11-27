import React from 'react'
import {Bookmark} from "lucide-react"

const App = () => {
  return (
    <div className="parent">
      
      <div className="card">  </div>
        <div className="top"> 
          <img src="https://cached.imagescaler.hbpl.co.uk/resize/scaleWidth/952/cached.offlinehbpl.hbpl.co.uk/news/NST/Amazon-logo-meaning.jpg" alt="" />
          <button>Save <Bookmark /></button>
        </div>
        <div className="center"></div>
          <h3>Amazon <span>5 Days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div>
            <h4>Part time</h4>
            <h4>Senior level</h4>
          </div>
        <div className="bottom"></div>
          <div >
            <div>
              <h3> $ 120/hr </h3>
              <p> Mumbai, India</p>
            </div>
            <button>Apply Now</button>
          </div>
    </div>
  )
}

export default App
