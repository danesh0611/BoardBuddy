import React, {useState} from 'react'
import { papers } from '../data/Pyqdata'
import { useParams } from 'react-router-dom';
import Pyqpapercard from '../components/Pyqpapercard';

function Pyqpapers() {
    const[year,setYear]=useState('all');
    const[exam,setExam]=useState('all');
    const {subject} = useParams();
    const filteredData=papers.filter((data)=>data.subject==subject && (year==='all' || data.year==year) && (exam==='all' || data.exam==exam));
  return (
    <div className='p-4 flex flex-col items-center gap-4'>
        <p className='text-lg font-semibold'>Available pyq papers for {subject} is {filteredData.length}</p>
        <select
    value={year}
    onChange={(e) => setYear(e.target.value)}
    className="border rounded-lg p-2"
>
    <option value="all">All Years</option>
    <option value="2026">2026</option>
    <option value="2025">2025</option>
    <option value="2024">2024</option>
    <option value="2023">2023</option>
    <option value="2022">2022</option>
</select>
        <div className='grid grd-cols:1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-6xl px-4 capital'>
        {filteredData.map((data) => (
            <Pyqpapercard
                key={data.id}
                year={data.year}
                subject={data.subject}
                exam={data.exam}
                url={data.url}
            />
        ))}
        </div>

      
    </div>
  )
}

export default Pyqpapers
