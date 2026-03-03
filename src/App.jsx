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
    setMemos(prev => prev.filter(m => m.id !== modal.memo.id))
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
        isOpen={modal?.type === 'view' || modal?.type === 'confirmDelete'}
        onClose={modal?.type === 'confirmDelete' ? undefined : closeModal}
        onDelete={
          modal?.type === 'view'
            ? () => setModal({ type: 'confirmDelete', memo: modal.memo })
            : deleteMemo
        }
        showDelete={modal?.type === 'view'}
      >
        {modal?.type === 'view' && (
          <>
            <h2 className='modalTitle'>{modal.memo.title}</h2>
            <p className='modalBody'>{modal.memo.body}</p>
          </>
        )}
        {modal?.type === 'confirmDelete' && (
          <>
            <h2>Delete memo?</h2>
            <p>This action cannot be undone.</p>

            <div className='modalActions'>
              <button onClick={() =>
                setModal({ type: 'view', memo: modal.memo })
              }>
                Cancel
              </button>
              <button onClick={deleteMemo}>
                Confirm delete
              </button>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

export default App
