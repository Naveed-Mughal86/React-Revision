import './App.css'
import Form from './components/Input'
import Student from './components/student'
import State from './components/useState'
import Students from './data/students'

function App() {
  return <>
    {/* <div>
      {Students.map((prop, index) => (
        <Student 
          key={index}
          name={prop.name}
          field={prop.filed}
        />
      ))}
    </div> */}

    {/* <State /> */}
    <Form />
  </>
}

export default App
