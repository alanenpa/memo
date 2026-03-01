import { useState } from 'react'
import './NewMemoModal.css'
import Modal from './Modal'

const NewMemoModal = ({ isOpen, onClose, onAddMemo }) => {

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const newItem = {
      id: Math.floor(Math.random() * 1000),
      title: title,
      body: body
    }
    onAddMemo(newItem)

    setTitle('')
    setBody('')
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
    >
      <form className='modalNewMemo' onSubmit={handleSubmit}>
        <div>
          <p className='newMemoFormHeader'>Title</p>
          <textarea
            className='newMemoTextarea title'
            rows={1}
            value={title}
            onChange={e => setTitle(e.target.value)}
          ></textarea>
        </div>
        <div>
          <p className='newMemoFormHeader'>Body</p>
          <textarea
            className='newMemoTextarea'
            rows={1}
            value={body}
            onChange={e => setBody(e.target.value)}
          ></textarea>
        </div>
        <button type='submit'>submit</button>
      </form>
    </Modal>
  )
}

export default NewMemoModal