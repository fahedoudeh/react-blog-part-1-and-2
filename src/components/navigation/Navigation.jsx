import LogoWhite from "../../assets/logo-white.png";
import { NavLink } from "react-router-dom";
import './Navigation.css'


function Navigation() {



  return (
    <nav className="navbar">
      <div className="logo">
        <img src={LogoWhite} alt="Logo" />
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({isActive}) => isActive ? "active" : "default"} >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/alle-posts" className={({isActive}) => isActive ? "active" : "default"} >Alle posts</NavLink>
        </li>
        <li>
          <NavLink to="/nieuwe-post" className={({isActive}) => isActive ? "active" : "default"} >Nieuwe post maken</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
