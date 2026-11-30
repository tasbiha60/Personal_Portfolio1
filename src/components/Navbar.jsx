import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="fle justify-start pt-2 px-8">
      <div className="flex space-x-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/education">Education</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
        </div>
      
    </nav>
  )
}

export default Navbar