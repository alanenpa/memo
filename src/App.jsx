import { useState } from 'react'
import './App.css'
import items from './items'
import Modal from './Modal'
import NewMemoModal from './NewMemoModal'

function App() {
  const [memos, setMemos] = useState(items)
  const [modal, setModal] = useState(null)

  const closeModal = () => setModal(null)

  const deleteMemo = () => {
    setMemos(memos.filter(m => m.id !== modal.memo.id))
    closeModal()
  }

  return (
    <>
      <nav className='navbar'>
        <h1>memo</h1>
      </nav>
      <div className='memoContainer'>
        <button className='newMemoButton' onClick={() => setModal({ type: 'new' })}>+</button>
        {memos.map((memo) => (
          <div key={memo.id} className='memoWrapper' onClick={() => setModal({ type: 'view', memo })}>
            <div className='memo'>
              <h2 className='memoTitle'>{memo.title}</h2>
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
        onDelete={deleteMemo}
      >
        {modal?.type === 'view' && (
          <>
            <h2 className='modalTitle'>{modal.memo.title}</h2>
            <p className='modalBody'>{modal.memo.body}</p>
          </>
        )}
      </Modal>
    </>
  )
}

export default App
