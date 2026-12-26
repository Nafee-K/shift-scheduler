import { useState, type SyntheticEvent } from 'react'

type Employee = {
  id: string
  name: string
}

function App() {

  const [employees, setEmployees] = useState<Employee[]>([])
  const [name, setName] = useState('')

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault()

    const trimmedName = name.trim()
    if (trimmedName === '') return

    const newEmployee: Employee = {
      id: crypto.randomUUID(),
      name: trimmedName,
    }

    setEmployees([...employees, newEmployee])
    setName('')
  }

  return (
    <main>
      <h1>Shift Scheduler</h1>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {employees.map((employee) => (
          <li key={employee.id}>{employee.name}</li>
        ))}
      </ul>
    </main>
  )
}

export default App
