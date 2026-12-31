import React from 'react'
import Statcard from './Statcard'
import Subjects from './Subjects'
import Footer1 from './Footer1'

function Hero() {
  return (
    <section className="flex flex-col items-center  gap-6 py-20">
        <span className="bg-[#006A63]/10 text-[#006A63] text-sm px-4 py-2 rounded-full">
            Alligned with CBSE Rationalised Syllabus
        </span>
        <h1 className="text-4xl font-bold text-[#111C2D] text-center max-w-2xl">
    Prepare for Class 10 Boards with 
    official papers and calm focus.
</h1>
<p className="text-lg text-[#59413A] max-w-xl text-center">
    Practice previous year questions, explore official sample
    papers and clear your doubts with AI.
</p>
<div className="flex flex-col md:flex-row gap-4">
    <button className="bg-[#9B2F00] text-[#FBF9F7] font-bold py-2 px-4 rounded-md hover:bg-[#7a2500]">
        Explore PYQS
    </button>
    <button className="border border-[#9B2F00] text-[#9B2F00] font-bold py-2 px-4 rounded-md hover:bg-[#7a2500] hover:text-white">
        Download Sample Papers
    </button>
</div>
<div className="flex flex-wrap items-center justify -center gap-6 py-6">
    <Statcard value="10 Years" label="Solved Board PYQs" />
    <Statcard value="4 Core" label="Class 10 Subjects" />
    <Statcard value="100%" label="NCERT-Cited AI" />
</div>

<Subjects/>

    </section>
    
  )
}

export default Hero
