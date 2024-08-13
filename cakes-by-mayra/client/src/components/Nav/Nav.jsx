import "./Nav.css"
import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="nav">
      <NavLink to="/" className="name">Cakes By Mayra</NavLink>
      <NavLink to="/" className="home-link">HOME</NavLink>
      <NavLink to="/" className="cake-gallery-link">CAKE GALLERY</NavLink>
      <NavLink to="/" className="cookie-gallery-link">COOKIE GALLERY</NavLink>
      <NavLink to="/cake-inquiry" className="form-link">CAKE ORDER INQUIRY</NavLink>
      <NavLink to="/cookie-inquiry" className="form-link">COOKIE ORDER INQUIRY</NavLink>
    </nav>
  )
}
