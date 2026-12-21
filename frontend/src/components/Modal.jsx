import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import './Modal.css'

const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (!isOpen) return

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      document.body.style.overflow = 'auto'
      document.body.style.paddingRight = 0
    }
  }, [isOpen])

  if (!isOpen) return null

  return createPortal(
    <div
      className="modalBackground"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="modalContent" onClick={(e) => e.stopPropagation()}>
        <button
          className="modalCloseButton"
          aria-label="close"
          onClick={onClose}
        >
          ×
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}

export default Modal
