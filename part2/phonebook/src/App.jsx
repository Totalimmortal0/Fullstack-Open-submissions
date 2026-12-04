import { useState, useEffect } from 'react'
import personServices from './services/persons'
import Person from './components/Person'
import NewPersonForm from './components/NewPersonForm'
import Search from './components/Search'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    personServices
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
  }, [])

  const addPerson = (event) => {
    event.preventDefault()

    const nameObject = {
        name: newName,
        number: newPhone
      }

    const personAlreadyInList = persons.find((person) => person.name === newName)
    if (personAlreadyInList) {
      if (window.confirm(`${newName} is already added to the phonebook, replace the old number with a new one?`)) {
        personServices
          .update(personAlreadyInList.id, nameObject)
          .then(response => {
            setPersons(persons.map(p => p.id !== personAlreadyInList.id ? p : response))
          })
      }
    } else {
      personServices
        .create(nameObject)
        .then(response => {
          setPersons(persons.concat(response))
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

  const deletePerson = person => {
    const id = person.id
    if (window.confirm(`Delete "${person.name}"?`)) {
      personServices
      .deletePerson(id)
      .then(response => {
        setPersons(persons.filter(p => p.id !== id))
      })
    }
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
      {personsToShow.map(person => <Person key={person.id} name={person.name} phone={person.number} delFunc={() => deletePerson(person)}/>)}

      {/* <div>debug: {newName}</div> */}
    </div>
  )
}

export default App