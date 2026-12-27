import { useState, type SyntheticEvent, useEffect } from 'react'
import { DAYS, DEFAULT_HOURS, type Day, type DayHours, type StoreHours } from './schedule'
import StoreHoursForm from './StoreHoursForm'


type Employee = {
  id: string
  name: string
  availability: Day[]
}

function loadEmployees(): Employee[] {
  const saved = localStorage.getItem('employees')
  if (!saved) return []

  const parsed = JSON.parse(saved) as Employee[]
  return parsed.map((employee) => ({
    ...employee,
    availability: employee.availability ?? [],
  }))
}

function loadStoreHours(): StoreHours {
  const saved = localStorage.getItem('storeHours')
  if (!saved) return DEFAULT_HOURS

  return JSON.parse(saved) as StoreHours
}

function App() {

  const [employees, setEmployees] = useState<Employee[]>(loadEmployees)
  const [name, setName] = useState('')

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees))
  }, [employees])

  const [storeHours, setStoreHours] = useState<StoreHours>(loadStoreHours)
  useEffect(() => {
    localStorage.setItem('storeHours', JSON.stringify(storeHours))
  }, [storeHours])

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault()

    const trimmedName = name.trim()
    if (trimmedName === '') return

    const newEmployee: Employee = {
      id: crypto.randomUUID(),
      name: trimmedName,
      availability: [],
    }

    setEmployees([...employees, newEmployee])
    setName('')
  }

  function handleRemove(id: string) {
    setEmployees(employees.filter((employee) => employee.id !== id))
  }

  function toggleDay(id: string, day: Day) {
    setEmployees(employees.map((employee) => {
      if (employee.id !== id) return employee

      const newDays = employee.availability.includes(day)
        ? employee.availability.filter((newDay) => newDay !== day)
        : [...employee.availability, day]

      return { ...employee, availability: newDays }
    }))
  }

  function handleHoursChange(day: Day, dayHours: DayHours) {
    setStoreHours({ ...storeHours, [day]: dayHours })
  }

  return (
    <main>
      <h1>Shift Scheduler</h1>
      <StoreHoursForm hours={storeHours} onChange={handleHoursChange} />
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)}
          aria-label="Employee name" placeholder="Employee name" />
        <button type="submit">Add</button>
      </form>

      <ul>
        {employees.map((employee) => (
          <li key={employee.id}>
            {employee.name}
            {DAYS.map((day) => (
              <label key={day}>
                <input
                  type="checkbox"
                  checked={employee.availability.includes(day)}
                  onChange={() => toggleDay(employee.id, day)}
                />
                {day}
              </label>
            ))}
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
