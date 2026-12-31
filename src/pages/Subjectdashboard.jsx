import React from 'react'
import {useParams} from 'react-router-dom'
import Subjectcard from '../components/Subjectcard';
import { Files, Book, FileText, Notebook, BookOpen } from 'lucide-react';

function Subjectdashboard() {
    const {subject} = useParams();
    const resources = [
    {
        subject: "PYQ Papers",
        description: "Solve previous year board exam papers.",
        icon: <Files size={24} />,
        slug: `${subject}/pyq-papers`
    },{
        subject: "NCERT Solutions",
        description: "Get solutions for NCERT textbooks.",
        icon: <Book size={24} />,
        slug: `${subject}/ncert-solutions`
    },
    {
        subject: "Cbse Sample Papers",
        description: "Practice with sample papers.",
        icon: <FileText size={24} />,
        slug: `${subject}/cbse-sample-papers`
    },
    {
        subject: "Study Notes",
        description: "Access comprehensive study notes.",
        icon: <Notebook size={24} />,
        slug: `${subject}/study-notes`
    },
    {
        subject:"chapter-wise-pyqs",
        description:"Solve chapter-wise previous year questions.",
        icon:<BookOpen size={24}/>,
        slug:`${subject}/chapter-wise-pyqs`
    }
    // Add the remaining four resources
]
  return (
    <div className="flex flex-col items-center justify-center gap-6">
        <h1  className="pt-4 text-3xl font-bold text-[#111C2D]  capitalize">{subject} Resources</h1>
        <div className="grid grid-cols:1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-6xl px-4 capital">
    {resources.map((resource)=>(<Subjectcard key={resource.slug} {...resource}/>))}
            </div>
   
    </div>
  )
}

export default Subjectdashboard
