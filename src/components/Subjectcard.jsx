import React from 'react'
import {ArrowRight} from 'lucide-react'
import { Link } from 'react-router-dom'

const Subjectcard = ({subject,description,icon,slug}) => {
  return (
    <Link to={`/subjects/${slug}`}>
      <div className=" bg-white flex flex-col items-start justify-center gap-2 border border-[#9B2F00] rounded-lg p-3 hover:shadow-md hover:-translate-y-1 transition-all duration-300 max-h-70 min-h-50">
       <div className="text-white bg-[#9B2F00] p-3 rounded-lg">{icon}</div> 
        <h1 className="text-xl font-bold text-[#111C2D]">{subject}</h1>
        <p className="text-[#59413A]">{description}</p>
        <ArrowRight />
    </div>
    </Link>
  )
}

export default Subjectcard
