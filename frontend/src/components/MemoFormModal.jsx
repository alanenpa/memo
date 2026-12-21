import { useEffect, useState, useId } from 'react'
import './MemoFormModal.css'
import Modal from './Modal'
import TextareaAutosize from 'react-textarea-autosize'

const MemoFormModal = ({ isOpen, onClose, initialMemo, onAddMemo, onSave }) => {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const id = useId()

  useEffect(() => {
    if (initialMemo) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTitle(initialMemo.title)
      setBody(initialMemo.body)
    } else {
      setTitle('')
      setBody('')
    }
  }, [initialMemo, isOpen])

  const handleClose = () => {
    setTitle('')
    setBody('')
    onClose()
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (initialMemo && onSave) {
      onSave({ ...initialMemo, title, body })
    } else {
      const newItem = {
        id: Math.floor(Math.random() * 1000),
        title: title,
        body: body,
      }
      onAddMemo(newItem)
      handleClose()
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <form className="memoForm" onSubmit={handleSubmit}>
        <div>
          <label className="memoFormHeader" htmlFor={`${id}-title`}>
            Title
          </label>
          <TextareaAutosize
            className="memoFormTextarea title"
            id={`${id}-title`}
            rows={1}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label className="memoFormHeader" htmlFor={`${id}-body`}>
            Body
          </label>
          <TextareaAutosize
            className="memoFormTextarea"
            id={`${id}-body`}
            rows={1}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        <button type="submit">{initialMemo ? 'save' : 'submit'}</button>
      </form>
    </Modal>
  )
}

export default MemoFormModal
