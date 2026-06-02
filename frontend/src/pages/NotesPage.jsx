import { useEffect, useState } from 'react'
import './NotesPage.css'
import Modal from '../components/Modal'
import MemoFormModal from '../components/MemoFormModal'
import api from '../api'

const NotesPage = () => {
    const [memos, setMemos] = useState([])
    const [modal, setModal] = useState(null) // 'new' || 'view' || 'confirmDelete'

    useEffect(() => {
      api.get('/memos')
      .then((res) => setMemos(res.data))
    }, [])
  
    const closeModal = () => setModal(null)
  
    const deleteMemo = () => {
      setMemos(prev => prev.filter(m => m.id !== modal.memo.id))
      closeModal()
    }

  return (
    <>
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
      <MemoFormModal
        isOpen={modal?.type === 'new' || modal?.type === 'edit'}
        onClose={closeModal}
        initialMemo={modal?.type === 'edit' ? modal.memo : null}
        onAddMemo={(memo) => setMemos(prev => [memo, ...prev])}
        onSave={(updatedMemo) => {
          setMemos(prev => prev.map(m => m.id === updatedMemo.id ? updatedMemo : m))
          setModal({ type: 'view', memo: updatedMemo })
        }}
      />
      <Modal
        isOpen={modal?.type === 'view' || modal?.type === 'confirmDelete'}
        onClose={modal?.type === 'confirmDelete' ? undefined : closeModal}
      >
        {modal?.type === 'view' && (
          <>
            <h2 className='modalTitle'>{modal.memo.title}</h2>
            <p className='modalBody'>{modal.memo.body}</p>

            <div className='modalActions'>
              <button onClick={() => setModal({ type: 'edit', memo: modal.memo })}>
                edit
              </button>
              <button onClick={() => setModal({ type: 'confirmDelete', memo: modal.memo })}>
                delete
              </button>
            </div>
          </>
        )}
        {modal?.type === 'confirmDelete' && (
          <>
            <h2>Delete memo?</h2>
            <p>This action cannot be undone.</p>

            <div className='modalActions'>
              <button onClick={() => setModal({ type: 'view', memo: modal.memo })}>
                cancel
              </button>
              <button onClick={deleteMemo}>
                confirm delete
              </button>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

export default NotesPage