import { Link } from 'react-router'
import './Navbar.css'

const Navbar = ({ token, handleToken }) => {
  return (
    <nav className="navbar">
      <Link to="/" className="navlink" style={{ color: 'white' }}>
        <b>memo</b>
      </Link>
      {token ? (
        <button className="navlink" onClick={() => handleToken(null)}>
          <b>log out</b>
        </button>
      ) : (
        <Link to="/login" className="navlink">
          <b>login</b>
        </Link>
      )}
    </nav>
  )
}

export default Navbar
