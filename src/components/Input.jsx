import { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"

export default function Form(){

    const [name, setName] = useState("")
    const [field, setField] = useState('')
    const [students, setStudents] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault();
        setDisplay({
            name: name,
            age: age
        })
    }

    useEffect(() => {
        fetchStudents();
    },[])

    async function fetchStudents(){
        const {data, error} = await supabase
            .from("Students")
            .select("*")
        if(error){
            console.log("Error fetching data",error)
        }
        else{
            setStudents(data)
        }
    }

    async function insertStudent(){
        const {data, error} = await supabase
            .from("Students")
            .insert([{
                name: name,
                field: field
            }])

        if(error){
            console.log("Error inserting data", error)
        }
        else{
            fetchStudents()
            setName("")
            setField("")
        }
    }

    return <>
            <input 
                type="text"
                value={name}
                placeholder="Enter a name..."
                onChange={(e) => setName(e.target.value)}
                />

            <input 
                type="text"
                value={field}
                placeholder="Enter field..."
                onChange={(e) => setField(e.target.value)}
                />

           {/* <button 
                type="submit"
                onClick={handleSubmit}
                >Submit
            </button>
            <p>Name : {display.name}</p>
            <p>age : {display.age}</p> */}

            <button onClick={insertStudent}>Add Student</button><br /><br />

            {students.map((student) => (
                <div key={student.id}>
                    <p>{student.name} - {student.field}</p>
                </div>
            ))}

    </>
}