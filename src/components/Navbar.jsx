import logo from "./logo.jpeg";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
        <img src={logo} alt="logo" />
        <h1>🍽️ Recipe Finder</h1>
        <ul>
            <li>Home</li>
            <li>About</li>
        </ul>
    </nav>
  );
}

export default Navbar;