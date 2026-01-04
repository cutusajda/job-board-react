import Card from "./Card"
import job from "../Jobs data"

const JobsOpening = () => {
  return ( 
    <div className="parent">
        {job.map((elem)=>{
            return <Card company={elem.companyName}  post={elem.datePosted}  name={elem.role} logo={elem.brandLogo} tag1={elem.tag1} tag2={elem.tag2} pay={elem.payPerHour} location={elem.location} />
        })}
        </div>
  )
}

export default JobsOpening