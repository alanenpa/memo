import { useState } from 'react'
import './App.css'
import Modal from './Modal'
import './NewMemoModal.css'
import items from './items'
import NewMemoModal from './NewMemoModal'

function App() {
  const [memos, setMemos] = useState(items)
  const [modal, setModal] = useState(null) // "new" | "view" | null

  const closeModal = () => setModal(null)

  return (
    <>
      <nav className='navbar'>
        <h1>memo</h1>
      </nav>
      <div className='memoContainer'>
        <button className='newMemoButton' onClick={() => setModal({ type: "new" })}>+</button>
        {memos.map((memo) => (
          <div key={memo.id} className='memoWrapper' onClick={() => setModal({ type: "view", memo })}>
            <div className='memo'>
              <h2>{memo.title}</h2>
              <p className='memoBody'>{memo.body}</p>
            </div>
          </div>
        ))}
      </div>
      <NewMemoModal
        isOpen={modal?.type === 'new'}
        onClose={closeModal}
        onAddMemo={(memo) => setMemos(prev => [memo, ...prev])}
      />
      <Modal
        isOpen={modal?.type === 'view'}
        onClose={closeModal}
      >
        {modal?.type === 'view' && (
          <>
            <h2>{modal.memo.title}</h2>
            <p>{modal.memo.body}</p>
          </>
        )}
      </Modal>
    </>
  )
}

export default App
