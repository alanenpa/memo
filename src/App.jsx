import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import './App.css'

const Modal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (!isOpen) return
  
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  if (!isOpen) return null

  return createPortal(
    <div className='modalBackground' onClick={onClose}>
      <div className='modalContent' onClick={(e) => e.stopPropagation()}>
        <button className="modalCloseButton" onClick={onClose}>×</button>
        {children}
      </div>
    </div>,
    document.body
  )
}

function App() {
  const [activeMemo, setActiveMemo] = useState(null)

  const items = [
    {
      id: 1,
      title: 'Some hard-coded header',
      body: 'You think water moves fast? You should see ice. It moves like it has a mind. Like it knows it killed the world once and got a taste for murder. After the avalanche, it took us a week to climb out. Now, I don\'t know exactly when we turned on each other, but I know that seven of us survived the slide... and only five made it out.'
    },
    {
      id: 2,
      title: 'test text',
      body: 'Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows.             Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing.'
    },
    {
      id: 3,
      title: 'test text',
      body: 'Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows.             Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing.'
    },
    {
      id: 4,
      title: 'qwertyqwertyqwertyqwerty',
      body: '459234075 1293 8471269 857124918 374298 7829 72390351785123410235 98124 7501924 857 12049587123 098172309581 37412340192834712039 84712309481723 409182734918 23471 2938 47129341 23 41234421412447 816259 7812098571 24 51243 41 23412 34123 412 3523562 341 2451 234124 12335621 4234514 3543154 2562562652652 526625256625'
    },
    {
      id: 5,
      title: 'qwertyqwertyqwertyqwerty',
      body: '459234075 1293 8471269 857124918 374298 7829 72390351785123410235 98124 7501924 857 12049587123 098172309581 37412340192834712039 84712309481723 409182734918 23471 2938 47129341 23 41234421412447 816259 7812098571 24 51243 41 23412 34123 412 3523562 341 2451 234124 12335621 4234514 3543154 2562562652652 526625256625'
    },
    {
      id: 6,
      title: 'qwertyqwertyqwertyqwerty',
      body: '459234075 1293 8471269 857124918 374298 7829 72390351785123410235 98124 7501924 857 12049587123 098172309581 37412340192834712039 84712309481723 409182734918 23471 2938 47129341 23 41234421412447 816259 7812098571 24 51243 41 23412 34123 412 3523562 341 2451 234124 12335621 4234514 3543154 2562562652652 526625256625'
    },
    {
      id: 7,
      title: 'qwertyqwertyqwertyqwerty',
      body: '459234075 1293 8471269 857124918 374298 7829 72390351785123410235 98124 7501924 857 12049587123 098172309581 37412340192834712039 84712309481723 409182734918 23471 2938 47129341 23 41234421412447 816259 7812098571 24 51243 41 23412 34123 412 3523562 341 2451 234124 12335621 4234514 3543154 2562562652652 526625256625'
    },
    {
      id: 8,
      title: 'qwertyqwertyqwertyqwerty',
      body: '459234075 1293 8471269 857124918 374298 7829 72390351785123410235 98124 7501924 857 12049587123 098172309581 37412340192834712039 84712309481723 409182734918 23471 2938 47129341 23 41234421412447 816259 7812098571 24 51243 41 23412 34123 412 3523562 341 2451 234124 12335621 4234514 3543154 2562562652652 526625256625'
    },
    {
      id: 9,
      title: 'test text',
      body: 'Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows. Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing.'
    },
    {
      id: 10,
      title: 'test text',
      body: 'Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows. Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing.'
    },
    {
      id: 11,
      title: 'test text',
      body: 'Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows. Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing.'
    },
    {
      id: 12,
      title: 'test text',
      body: 'Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows. Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing. Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows. Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing.'
    },
    {
      id: 13,
      title: 'test text',
      body: 'Well, the way they make shows is, they make one show. That show\'s called a pilot. Then they show that show to the people who make shows, and on the strength of that one show they decide if they\'re going to make more shows. Some pilots get picked and become television programs. Some don\'t, become nothing. She starred in one of the ones that became nothing.'
    },
  ]

  return (
    <>
      <nav className='navbar'>
        <h1>memo</h1>
      </nav>

      <div className='memoContainer'>
        <button className='newMemoButton'>+</button>
        {items.map((memo) => (
          <div key={memo.id} className='memoWrapper' onClick={() => setActiveMemo(memo)}>
            <div className='memo'>
              <h2>{memo.title}</h2>
              <p className='memoBody'>{memo.body}</p>
            </div>
          </div>
        ))}
      </div>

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
