import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import './Modal.css'

const Modal = ({ isOpen, onClose, onDelete, showDelete, children }) => {
  useEffect(() => {
    if (!isOpen) return

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      document.body.style.overflow = 'auto'
      document.body.style.paddingRight = 0
    }
  }, [isOpen])

  if (!isOpen) return null

  return createPortal(
    <div className='modalBackground' onClick={onClose}>
      <div className='modalContent' onClick={(e) => e.stopPropagation()}>
        <button className='modalCloseButton' onClick={onClose}>×</button>
        {children}
        {onDelete && showDelete &&
          <button className='modalActions' onClick={onDelete}>delete</button>
        }
      </div>
    </div>,
    document.body
  )
}

export default Modal