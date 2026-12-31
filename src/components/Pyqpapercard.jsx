
import {FileArchive} from'lucide-react'

const Pyqpapercard = ({year,subject,exam,url}) => {
  return (
    <div className='flex flex-col items-start border border-[#9B2F00] rounded-lg p-3 hover:shadow-md hover:-translate-y-1 transition-all duration-300 gap-2'>
       <div className="bg-[#9B2F00] text-white p-2 rounded-lg">
    <FileArchive size={24} />
</div>
        <h1 className='text-lg font-bold'>{year}</h1>
        <h2 className='text-md font-semibold capitalize'>{subject}</h2>
        <h3 className='text-sm font-medium'>{exam}</h3>
        <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-[#9B2F00] text-white px-4 py-2 rounded-md w-full text-center hover:bg-[#7a2500] transition-colors"
>
    Download ZIP
</a>
    </div>
  )
}


export default Pyqpapercard
