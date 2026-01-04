import React from 'react'
import './Card.css'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
  return (
    <div className="parent">
      <div className="child">
        <div>
          <div className="top">
          <img src={props.logo} alt="" />
          <button>Save <Bookmark size={10} /></button>

        </div>
        <div className="center">
          <h3>{props.company} <span>{props.post}</span></h3>
          <h2>{props.name}</h2>
        <div className="tag">
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>
        </div>
        </div>
        <div className="bottom">
          <div >
            <h3>
              ${props.pay}/hour
            </h3>
            <p>{props.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default Card