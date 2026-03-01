import { useState } from 'react'
import './App.css'
import Modal from './Modal'
import './NewMemoModal.css'
import items from './items'
import NewMemoModal from './NewMemoModal'

function App() {
  const [activeMemo, setActiveMemo] = useState(null)
  const [newMemo, setNewMemo] = useState(false)
  const [memos, setMemos] = useState(items)

  return (
    <>
      <nav className='navbar'>
        <h1>memo</h1>
      </nav>
      <div className='memoContainer'>
        <button className='newMemoButton' onClick={() => setNewMemo(true)}>+</button>
        {memos.map((memo) => (
          <div key={memo.id} className='memoWrapper' onClick={() => setActiveMemo(memo)}>
            <div className='memo'>
              <h2>{memo.title}</h2>
              <p className='memoBody'>{memo.body}</p>
            </div>
          </div>
        ))}
      </div>
      <NewMemoModal
        isOpen={newMemo}
        onClose={() => setNewMemo(false)}
        onAddMemo={(memo) => setMemos(prev => [memo, ...prev])}
      />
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
