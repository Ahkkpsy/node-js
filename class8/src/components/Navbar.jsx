
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-sm navbar-dark bg-dark">

            <div className="navbar-brand">
                <h4>My app</h4>
            </div>

            <ul className="navbar-nav ml-auto">

                <li className="nav-item">
                    <NavLink
                        to="/register"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Register
                    </NavLink>
                </li>

                <li className="nav-item">
                    <NavLink
                        to="/login"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Login
                    </NavLink>
                </li>

            </ul>
        </nav>
    );
}

export default Navbar;
