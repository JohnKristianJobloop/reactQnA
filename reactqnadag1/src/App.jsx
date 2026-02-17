import { MyFirstComponent } from './MyFirstComponent'
import { ComponentWithProps } from './ComponentWithProps'
import peopleDataset from './people'
import { useState } from 'react'
import './App.css'

function App() {
  const [people, setPeople] = useState(peopleDataset)

  function updatePeople(formData){
    setPeople([...people, {name: formData.get('nameInput'), age: formData.get('ageInput'), vocation: formData.get('vocationInput')}])
  }
  return (
    <>
      <h1>Hello!</h1>
      <MyFirstComponent/>
      <p className='paragraph'>Bottom text</p>
      <div className='cardcontainer'>{
        people.map((person, i)=>
            <ComponentWithProps age={person.age} name={person.name} vocation={person.vocation} key={i}/>
        )
      }
      <h3>Add a person:</h3>
      <form action={updatePeople}>
      <div>
        <label htmlFor="nameInput">Type a name:</label>
        <input type="text" name="nameInput" id="nameInput"/>
      </div>
      <div>
        <label htmlFor="ageInput">Select an age:</label>
        <input type="number" name="ageInput" id="ageInput"/>
      </div>
      <div>
        <label htmlFor="vocationInput">Type a vocation: </label>
        <input type="text" name="vocationInput" id="vocationInput"/>
      </div>
      <button type="submit">Sumbit!</button>
      </form>
      </div>
    </>
  )
}

export default App
