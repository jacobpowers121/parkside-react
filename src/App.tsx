import { useState } from 'react'
import TestButton from './components/TestButton.tsx'

function App() {
  const [count, setCount] = useState(0)

  const handleClick = () => setCount((c) => c + 1)

  return (
    <>
      <TestButton buttonText="Click Me!" buttonColor="blue" onClick={handleClick} />
      <TestButton buttonText="Click Me!" buttonColor="green" onClick={handleClick} />
      <TestButton buttonText="Click Me!" buttonColor="red" onClick={handleClick} />
      <p>Clicked {count} {count === 1 ? 'time' : 'times'}</p>
    </>
  )
}

export default App
