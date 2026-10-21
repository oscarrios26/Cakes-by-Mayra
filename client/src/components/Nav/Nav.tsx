import "./Nav.scss";
import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Nav() {
  const [displayStyle, setDisplayStyle] = useState<string>("none");

  function myFunction(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();

    if (displayStyle === "block") {
      setDisplayStyle("none");
    } else {
      setDisplayStyle("block");
    }
  }

  return (
    <>
      <nav className="nav pc-version">
        <NavLink to="/" className="name">Cakes By Mayra</NavLink>
        <NavLink to="/" className="home-link">HOME</NavLink>
        <NavLink to="/cake-gallery" className="cake-gallery-link">CAKE GALLERY</NavLink>
        <NavLink to="/cookie-gallery" className="cookie-gallery-link">COOKIE GALLERY</NavLink>
        <NavLink to="/cake-inquiry" className="form-link">CAKE ORDER INQUIRY</NavLink>
        <NavLink to="/cookie-inquiry" className="form-link">COOKIE ORDER INQUIRY</NavLink>
      </nav>

      <div className="topnav">
        <NavLink to="/"><p className="nav-name">Cakes By Mayra</p></NavLink>

        <div id="myLinks" style={{ display: displayStyle }}>
          <NavLink to="/" className="home-link" onClick={() => setDisplayStyle("none")}>HOME</NavLink>
          <NavLink to="/cake-gallery" className="cake-gallery-link" onClick={() => setDisplayStyle("none")}>CAKE GALLERY</NavLink>
          <NavLink to="/cookie-gallery" className="cookie-gallery-link" onClick={() => setDisplayStyle("none")}>COOKIE GALLERY</NavLink>
          <NavLink to="/cake-inquiry" className="form-link" onClick={() => setDisplayStyle("none")}>CAKE ORDER INQUIRY</NavLink>
          <NavLink to="/cookie-inquiry" className="form-link" onClick={() => setDisplayStyle("none")}>COOKIE ORDER INQUIRY</NavLink>
        </div>

        <a href="/" className="icon" onClick={(e) => myFunction(e)}>
          <i className="fa fa-bars"></i>
        </a>
      </div>
    </>
  );
}
