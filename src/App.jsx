import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [displayedName, setDisplayedName] = useState('')

  function displayName(event) {
    event.preventDefault()
    setDisplayedName(name.trim())
  }

  return (
    <main className="name-app">
      <form className="name-form" onSubmit={displayName}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <button type="submit">Display name</button>
      </form>

      <p className="name-result" aria-live="polite">{displayedName}</p>
    </main>
  )
}

export default App
