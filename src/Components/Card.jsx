import React from 'react'
import './Card.css'
import { Bookmark } from 'lucide-react'

const Card = () => {
  return (
    <div className="parent">
      <div className="child">
        <div>
          <div className="top">
          <img src="https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?20171005153412" alt="" />
          <button>Save <Bookmark size={10} /></button>

        </div>
        <div className="center">
          <h3>Amazon <span>5 days ago</span></h3>
          <h2>Sajda UI/UX Designer</h2>
        <div className="tag">
          <h4>Part Time</h4>
          <h4>Senior Developer</h4>
        </div>
        </div>
        </div>
        <div className="bottom">
          <div >
            <h3>
              $120/hr
            </h3>
            <p>Kolkata, India</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default Card