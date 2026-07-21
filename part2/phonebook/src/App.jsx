import { useState, useEffect } from 'react'
import personService from './services/persons'
import './index.css'

const Notification = ({ message, type }) => {
  if (message === null) return null
  return <div className={type}>{message}</div>
}

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [message, setMessage] = useState(null)
  const [msgType, setMsgType] = useState('success')

  useEffect(() => {
    personService.getAll().then(initialPersons => setPersons(initialPersons))
  }, [])

  const notify = (msg, type='success') => {
    setMessage(msg)
    setMsgType(type)
    setTimeout(() => setMessage(null), 5000)
  }

  const addPerson = (e) => {
    e.preventDefault()
    const personObj = { name: newName, number: newNumber }
    const existing = persons.find(p => p.name === newName)

    if (existing) {
      if (window.confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)) {
        personService.update(existing.id, personObj)
          .then(returnedPerson => {
            setPersons(persons.map(p => p.id !== existing.id ? p : returnedPerson))
            setNewName(''); setNewNumber('')
            notify(`Updated ${newName}`)
          })
          .catch(() => {
            notify(`Information of ${newName} has already been removed from server`, 'error')
            setPersons(persons.filter(p => p.id !== existing.id))
          })
      }
      return
    }

    personService.create(personObj).then(returnedPerson => {
      setPersons(persons.concat(returnedPerson))
      setNewName(''); setNewNumber('')
      notify(`Added ${newName}`)
    })
  }

  const deletePerson = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      personService.remove(id).then(() => {
        setPersons(persons.filter(p => p.id !== id))
        notify(`Deleted ${name}`)
      })
    }
  }

  const personsToShow = persons.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} type={msgType} />
      <div>filter shown with: <input value={filter} onChange={(e) => setFilter(e.target.value)} /></div>
      
      <h3>Add a new</h3>
      <form onSubmit={addPerson}>
        <div>name: <input value={newName} onChange={(e) => setNewName(e.target.value)} /></div>
        <div>number: <input value={newNumber} onChange={(e) => setNewNumber(e.target.value)} /></div>
        <div><button type="submit">add</button></div>
      </form>

      <h3>Numbers</h3>
      {personsToShow.map(p => 
        <div key={p.name}>
          {p.name} {p.number} <button onClick={() => deletePerson(p.id, p.name)}>delete</button>
        </div>
      )}
    </div>
  )
}

export default App