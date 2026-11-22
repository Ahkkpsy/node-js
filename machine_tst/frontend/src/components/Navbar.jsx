import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import api from "./services/api";
import { removeUser } from "../redux/slices/authSlice";

function Navbar() {
    const user = useSelector((state) => state.auth.user);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post("logout/");
        } catch (error) {
            console.log("Logout API error", error);
        }

        localStorage.removeItem("token");
        dispatch(removeUser());
        navigate("/");
    };

    return (
        <nav className="navbar">
            <h2>Shortify</h2>

            <div className="nav-links">
                <Link to="/home">Home</Link>
                <Link to="/add">Create URL</Link>

                <span>{user?.username}</span>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;