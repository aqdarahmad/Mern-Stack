import React, { useEffect, useState } from 'react'
import Students from '../../components/Students/Students'
import Student from '../../components/Students/Student'
import About from '../../components/About/About';

export default function Studentspage() {
    const [students, setStudents] = useState([]);

    const fetchStudents = async () => {
        const response = await fetch("http://localhost:3000/myStudents");
        const data = await response.json();
        setStudents(data);
    }

    useEffect(() => {
        fetchStudents();
    }, [])

    return (
        <div>

            <About />

            <Students>
                {
                    students.map(st => <Student key={st.id} student={st} />)
                }
            </Students>

            
        </div>
    )
}
