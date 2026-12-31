import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Sparkles, Menu, X } from 'lucide-react'

function Navbar() {
  const [isopen, setopen] = useState(false)

  return (
    <div>
      <nav className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-2">
          <div className="bg-[#9B2F00] text-white p-2 rounded-lg">
            <BookOpen size={24} />
          </div>
          <h1 className="text-xl font-bold">Boardbuddy</h1>
        </div>

        <div className="hidden md:flex gap-4">
          <Link to="/" className="hover:text-[#9B2F00] transition-colors duration-300">
            Home
          </Link>
          <Link to="/subjects" className="hover:text-[#9B2F00] transition-colors duration-300">
            Subjects
          </Link>
          <Link to="#" className="hover:text-[#9B2F00] transition-colors duration-300">
            Sample Papers
          </Link>
          <Link to="#" className="hover:text-[#9B2F00] transition-colors duration-300">
            PYQs
          </Link>
        </div>

        <button className="hidden md:flex items-center gap-2 bg-[#9B2F00] text-[#FBF9F7] font-bold py-2 px-4 rounded-md hover:bg-[#7a2500]">
          <Sparkles size={18} />
          Ask AI
        </button>

        <button className="md:hidden" onClick={() => setopen(!isopen)}>
          {isopen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isopen && (
        <div className="md:hidden flex flex-col gap-4 p-4">
          <Link to="/">Home</Link>
          <Link to="/subjects">Subjects</Link>
          <Link to="#">Sample Papers</Link>
          <Link to="#">PYQs</Link>
        </div>
      )}
    </div>
  )
}

export default Navbar
