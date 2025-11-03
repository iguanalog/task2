import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import '../App.css'
import HelloCard from '../assets/components/HelloCard/HelloCard'
import LittleForm from '../assets/components/LittleForm/LittleForm'
import Todo from '../assets/components/Todo/Todo'

export default function Lab() {
  const [count, setCount] = useState<number>(0)
  const [name, setName] = useState<string>('Calitate')

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <section style={{display: 'flex', gap: 24, alignItems: 'flex-start', marginTop: 16}}>
        <div style={{flex: 1}}>
          <HelloCard name={name} age={21} />
        </div>

        <aside style={{width: 320}}>
          <LittleForm changeName={(n) => setName(n)} />
          <div style={{height:12}} />
          <Todo />
        </aside>
      </section>

      <div className="card" style={{marginTop: 20}}>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/pages/Lab.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}
