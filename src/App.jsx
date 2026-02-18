import { useState } from 'react'
import './App.css'
import Modal from './Modal'
import items from './items'

function App() {
  const [activeMemo, setActiveMemo] = useState(null)

  return (
    <>
      <nav className='navbar'>
        <h1>memo</h1>
      </nav>
      <div className='memoContainer'>
        <button className='newMemoButton'>+</button>
        {items.map((memo) => (
          <div key={memo.id} className='memoWrapper' onClick={() => setActiveMemo(memo)}>
            <div className='memo'>
              <h2>{memo.title}</h2>
              <p className='memoBody'>{memo.body}</p>
            </div>
          </div>
        ))}
      </div>
      <Modal
        isOpen={!!activeMemo}
        onClose={() => setActiveMemo(null)}
      >
        {activeMemo && (
          <>
            <h2>{activeMemo.title}</h2>
            <p>{activeMemo.body}</p>
          </>
        )}
      </Modal>
    </>
  )
}

export default App
