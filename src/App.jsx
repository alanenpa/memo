import './App.css'

function App() {

  return (
    <>
      <nav className='navbar'>
        <h1>memo</h1>
      </nav>

      <div className='memoContainer'>
        <button className='newMemoButton'>+</button>
        <div className='memo'>
          <h2>Some hard-coded header</h2>
          <p>
            You think water moves fast? You should see ice.
            It moves like it has a mind. Like it knows it killed the world once and got a taste for murder.
            After the avalanche, it took us a week to climb out.
            Now, I don't know exactly when we turned on each other, but I know that seven of us survived the slide...
            and only five made it out.
          </p>
        </div>
        <div className='memo'>
          <h2>test text</h2>
          <p>
            Well, the way they make shows is, they make one show.
            That show's called a pilot. Then they show that show to the people who make shows,
            and on the strength of that one show they decide if they're going to make more shows.
            Some pilots get picked and become television programs. Some don't, become nothing.
            She starred in one of the ones that became nothing.
          </p>
        </div>
        <div className='memo'>
          <h2>qwertyqwertyqwertyqwerty</h2>
          <p>
            459234075 1293 8471269 857124918 374298 7829 72390351785
            123410235 98124 7501924 857 12049587123 098172309581 374
            12340192834712039 84712309481723 409182734918 23471 2938 47129341 23
            41234421412447 816259 7812098571 24 51243 41 23412 34123 412 3523562 341
            2451 234124 12335621 4234514 3543154 2562562652652 526625
            256625
          </p>
        </div>
      </div>
    </>
  )
}

export default App
