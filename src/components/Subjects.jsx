import { Calculator, FlaskConical, Globe,PenTool} from 'lucide-react'
import Subjectcard from './Subjectcard'
function Subjects() {
    const subjects=[
        { subject: "Mathematics", description: "Practice problems and concepts.", icon: <Calculator size={24}/>, slug: "mathematics" },
        { subject: "Science", description: "Explore Physics, Chemistry, and Biology.", icon: <FlaskConical size={24}/>, slug:"science"  },
        { subject: "English", description: "Improve your language skills.", icon: <PenTool size={24}/> ,slug:"english"  },
        { subject: "Social Science", description: "Learn History, Geography, and Civics.", icon: <Globe size={24}/>, slug:"social-science" },
    ]
    return (
        <section  className="  bg-[#F5F5F5] flex flex-col items-center gap-4 py-10 px-6 w-full flex-1"> 
            <h2 className="text-2xl font-bold text-[#A86542]">Explore by Subject</h2>
            <p className="text-[#59413A]">Choose a subject to start your preparation.</p>
            <div className= "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl">
             {subjects.map((subject, index) => (
                    <Subjectcard key={subject.slug} {...subject} />
                ))}

            </div>
        </section>
    )
}

export default Subjects