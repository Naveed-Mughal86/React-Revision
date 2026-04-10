import './App.css'
import Student from './components/student'
import Students from './data/students'

function App() {
  return <>
    <div>
      {Students.map((prop, index) => (
        <Student 
          key={index}
          name={prop.name}
          field={prop.filed}
        />
      ))}
    </div>
  </>
}

export default App
