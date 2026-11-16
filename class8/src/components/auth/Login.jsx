
import axios from 'axios';
import { useState } from 'react';
import Navbar from '../Navbar';

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    function attemptLogin() {

        const user = {
            email: email,
            password: password
        };

        axios.post(
            'https://worksheet-auth.mashupstack.com/login',
            user
        )
        .then(response => {

            setErrorMessage('');

            console.log(response.data.token);

            alert('Successfully Logged In');

        })
        .catch(error => {

            if (error.response?.data?.errors) {

                setErrorMessage(
                    Object.values(error.response.data.errors).join(' ')
                );

            }
            else if (error.response?.data?.message) {

                setErrorMessage(error.response.data.message);

            }
            else {

                setErrorMessage('Failed to login');

            }

        });
    }

    return (
        <div>

            <Navbar />

            <div className="container mt-5">

                <div className="row">

                    <div className="col-8 offset-2">

                        <h1>Login</h1>

                        {errorMessage &&
                            <div className="alert alert-danger">
                                {errorMessage}
                            </div>
                        }

                        <div className="form-group">
                            <label>Email:</label>

                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Password:</label>

                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button
                            className="btn btn-primary mt-3"
                            onClick={attemptLogin}
                        >
                            Login
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
