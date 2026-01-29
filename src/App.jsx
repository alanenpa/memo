import './App.css'

function App() {

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <>
      <nav className='navbar'>
        <h1>memo</h1>
      </nav>
      <div className='container'>
        
        <div className='noteform'>
          <form onSubmit={handleSubmit}>
            <p>form</p>
            <textarea name='note'></textarea>
            <button type='submit'>submit</button>
          </form>
        </div>

        <div className='separator'></div>

        <div className='notes'>
          <p>notes</p>
        </div>
      </div>
    </>
  )
}

export default App
