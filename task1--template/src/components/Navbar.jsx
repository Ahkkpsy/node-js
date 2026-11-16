
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-sm navbar-dark bg-dark">
            <div className="navbar-brand">
                <h4>Todo List</h4>
            </div>

            <div className="navbar-collapse">
                <ul className="navbar-nav ml-auto">

                    <li className="nav-item">
                        <NavLink to="/" className={({isActive}) =>
                            "nav-link " + (isActive ? "active" : "")
                        }>
                            Home
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink to="/aboutus" className={({isActive}) =>
                            "nav-link " + (isActive ? "active" : "")
                        }>
                            About us
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink to="/crud" className={({isActive}) =>
                            "nav-link " + (isActive ? "active" : "")
                        }>
                            Crud
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink to="/posts" className={({isActive}) =>
                            "nav-link " + (isActive ? "active" : "")
                        }>
                            Blog
                        </NavLink>
                    </li>

                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
