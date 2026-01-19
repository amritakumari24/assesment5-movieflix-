import { NavLink } from "react-router-dom";
import '../styles/Navigation.css'

function Navigation() {
    return(
        <nav className="nav">
            <h2>MovieFlix</h2>
            <div>
         <NavLink to="/" end>Home</NavLink>
          <NavLink to="/favorites">Favorites</NavLink>
            </div>
        </nav>
    )
}
export default Navigation;
