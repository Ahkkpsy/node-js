import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/authSlice";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    var [username, setUsername] = useState("");
    var [password, setPassword] = useState("");
    var [errorMessage, setErrorMessage] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    function attemptLogin() {
        api.post("login/", {
            username: username,
            password: password
        })
        .then(response => {
            setErrorMessage("");

            var user = {
                username: username,
                token: response.data.token
            };

            localStorage.setItem("token", response.data.token);

            dispatch(setUser(user));

            navigate("/home");
        })
        .catch(error => {
            if (error.response?.data?.errors) {
                setErrorMessage(
                    Object.values(error.response.data.errors).join("")
                );
            }
            else if (error.response?.data?.message) {
                setErrorMessage(error.response.data.message);
            }
            else if (error.response?.data?.detail) {
                setErrorMessage(error.response.data.detail);
            }
            else {
                setErrorMessage("Failed to login. Please check .");
            }
        });
    }

    return (
        <div>
            <Navbar />

            <div className="container">
                <div className="row">
                    <div className="col-8 offset-2">
                        <h1>Login</h1>

                        {errorMessage ?
                            <div className="alert alert-danger">
                                {errorMessage}
                            </div>
                            : ""
                        }

                        <div className="form-group">
                            <label>Username:</label>

                            <input
                                type="text"
                                className="form-control"
                                value={username}
                                onInput={(event) => setUsername(event.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Password:</label>

                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onInput={(event) => setPassword(event.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <button
                                className="btn btn-primary float-right"
                                onClick={attemptLogin}
                            >
                                Login
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;