import React from 'react'
import {Bookmark} from "lucide-react"



const Card = (props) => {

  console.log(props.company);
  console.log(props.post);
  console.log(props.tag1);  
  console.log(props.tag2);
  console.log(props.brandLogo);
  console.log(props.pay);
  return (
          <div className="Card">



        <div>
                  <div className="top"> 
          <img src="https://cdn0.iconfinder.com/data/icons/most-usable-logos/120/Amazon-512.png" alt="" />
          <button>Save <Bookmark /></button>
        </div>
        <div className="center">
          <h3>{props.company} <span>5 Days ago</span></h3>
          <h2>{props.post}</h2>
          <div className='tag'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        </div>
        <div className="bottom">
          <div>
            <h3> ${props.pay} </h3>
            <p> Mumbai, India</p>
            <button>Apply Now</button>
          </div>
        </div>
      
      
      
      </div>
  )
}

export default Card
