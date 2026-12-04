import { useState, useEffect } from 'react'
import axios from 'axios'
import Person from './components/Person'
import NewPersonForm from './components/NewPersonForm'
import Search from './components/Search'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    axios
      .get("http://localhost:3001/persons")
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    const nameAlreadyInList = persons.find((person) => person.name === newName)
    if (nameAlreadyInList) {
      alert(`${newName} is already on the list`)
    } else {
      const nameObject = {
        name: newName,
        number: newPhone,
        id: persons[persons.length - 1].id + 1
      }
      axios
        .post('http://localhost:3001/persons', nameObject)
        .then(response => {
          setPersons(persons.concat(nameObject))
          setNewName("")
          setNewPhone("")
        })
    }
  }

  const handleNameInput = (event) => {
    setNewName(event.target.value)
  }

  const handlePhoneInput = (event) => {
    setNewPhone(event.target.value)
  }

  const handleFilter = (event) => {
    setFilter(event.target.value)
  }

  // thank God for the MDN docs
  const personsToShow = filter ? persons.filter((person) => person.name.toLowerCase().includes(filter.toLowerCase())) : persons

  return (
    <div>
      <h2>Phonebook</h2>
      <Search handler={handleFilter}/>
      <h3>Add New</h3>
      <NewPersonForm 
        onSubmit={addPerson}
        nameValue={newName}
        nameHandler={handleNameInput}
        phoneValue={newPhone}
        phoneHandler={handlePhoneInput}
        />

      <h3>Numbers</h3>
      {personsToShow.map(person => <Person key={person.id} name={person.name} phone={person.number}/>)}

      {/* <div>debug: {newName}</div> */}
    </div>
  )
}

export default App