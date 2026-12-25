import { useEffect, useState } from 'react'
import './NotesPage.css'
import Modal from '../components/Modal'
import MemoFormModal from '../components/MemoFormModal'
import api from '../api'
import { Link, useLocation, useNavigate } from 'react-router'

const NotesPage = ({ token }) => {
  const [memos, setMemos] = useState([])
  const [modal, setModal] = useState(null) // 'new' || 'view' || 'confirmDelete'
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (token) {
      api
        .get('/memos')
        .then((res) => setMemos(res.data))
        .catch((err) => {
          console.error('failed to retrieve memos:', err.response?.data)
        })
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMemos([])
    }
  }, [token])

  useEffect(() => {
    const id = location.pathname.split('/memo/')[1]
    if (id && memos.length > 0) {
      const memo = memos.find((m) => m.id === id)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (memo) setModal({ type: 'view', memo })
    } else if (!id) {
      setModal((prev) => (prev?.type === 'new' ? prev : null))
    }
  }, [location.pathname, memos])

  const closeModal = () => {
    setModal(null)
    navigate('/', { replace: true })
  }

  const openMemo = (memo) => {
    navigate(`/memo/${memo.id}`, { state: { backgroundLocation: location } })
  }

  const createMemo = (memo) => {
    api
      .post('/memos', memo)
      .then((res) => {
        setMemos((prev) =>
          [res.data, ...prev].sort(
            (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
          )
        )
        closeModal()
      })
      .catch((err) => {
        console.error('failed to create memo:', err.response?.data)
        alert(err.response?.data?.error || 'Could not save memo')
      })
  }

  const updateMemo = (memo) => {
    api
      .put(`/memos/${memo.id}`, memo)
      .then((res) => {
        setMemos((prev) => {
          const updated = prev.map((m) => (m.id === res.data.id ? res.data : m))
          return updated.sort(
            (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
          )
        })
        setModal({ type: 'view', memo: res.data })
      })
      .catch((err) => {
        console.error('failed to update memo:', err.response?.data)
      })
  }

  const deleteMemo = () => {
    api
      .delete(`/memos/${modal.memo.id}`)
      .then(() => {
        setMemos((prev) => prev.filter((m) => m.id !== modal.memo.id))
        closeModal()
      })
      .catch((err) => {
        console.error('failed to delete memo:', err.response?.data)
      })
  }

  return (
    <>
      <div className="memoContainer">
        {token ? (
          <button
            className="newMemoButton"
            onClick={() => setModal({ type: 'new' })}
          >
            +
          </button>
        ) : (
          <p>
            Please{' '}
            <Link to="/login">
              <b>log in</b>
            </Link>{' '}
            to use memo
          </p>
        )}
        {memos.map((memo) => (
          <div
            key={memo.id}
            className="memoWrapper"
            onClick={() => openMemo(memo)}
          >
            <div className="memo">
              <h2 className="memoTitle">{memo.title}</h2>
              <p className="memoBody">{memo.body}</p>
            </div>
          </div>
        ))}
      </div>
      <MemoFormModal
        isOpen={modal?.type === 'new' || modal?.type === 'edit'}
        onClose={closeModal}
        initialMemo={modal?.type === 'edit' ? modal.memo : null}
        onAddMemo={(memo) => createMemo(memo)}
        onSave={(updatedMemo) => updateMemo(updatedMemo)}
      />
      <Modal
        isOpen={modal?.type === 'view' || modal?.type === 'confirmDelete'}
        onClose={modal?.type === 'confirmDelete' ? undefined : closeModal}
      >
        {modal?.type === 'view' && (
          <>
            <h2 className="modalTitle">{modal.memo.title}</h2>
            <p className="modalBody">{modal.memo.body}</p>

            <div className="modalActions">
              <button
                onClick={() => setModal({ type: 'edit', memo: modal.memo })}
              >
                edit
              </button>
              <button
                onClick={() =>
                  setModal({ type: 'confirmDelete', memo: modal.memo })
                }
              >
                delete
              </button>
            </div>
          </>
        )}
        {modal?.type === 'confirmDelete' && (
          <>
            <h2>Delete memo?</h2>
            <p>This action cannot be undone.</p>

            <div className="modalActions">
              <button
                onClick={() => setModal({ type: 'view', memo: modal.memo })}
              >
                cancel
              </button>
              <button onClick={deleteMemo}>confirm delete</button>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

export default NotesPage
