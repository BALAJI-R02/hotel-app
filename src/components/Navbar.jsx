import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">HOTEL</Link>
        <Link to="/hotels/new" className="btn btn-primary">Add Hotel</Link>
      </div>
    </header>
  );
}

export default Navbar;
