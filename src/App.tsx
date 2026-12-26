import { useState, type SyntheticEvent, useEffect } from 'react'

type Employee = {
  id: string
  name: string
}

function loadEmployees(): Employee[] {
  const saved = localStorage.getItem('employees')
  return saved ? (JSON.parse(saved) as Employee[]) : []
}

function App() {

  const [employees, setEmployees] = useState<Employee[]>(loadEmployees)
  const [name, setName] = useState('')

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees))
  }, [employees])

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

  function handleRemove(id: string) {
    setEmployees(employees.filter((employee) => employee.id !== id))
  }

  return (
    <main>
      <h1>Shift Scheduler</h1>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)}
        aria-label="Employee name" placeholder="Employee name" />
        <button type="submit">Add</button>
      </form>

      <ul>
        {employees.map((employee) => (
          <li key={employee.id}>
            {employee.name}
            <button type="button" onClick={() => handleRemove(employee.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
