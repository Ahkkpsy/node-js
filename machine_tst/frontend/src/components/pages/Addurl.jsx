import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import api from "../services/api";
import { addUrl } from "../../redux/slices/urlSlice";

function AddUrl() {
    const [title, setTitle] = useState("");
    const [original_url, setOriginalUrl] = useState("");
    const [error, setError] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("urls/add/", {
                title,
                original_url
            });

            dispatch(addUrl(response.data));

            navigate("/home");
        } catch (error) {
            setError(
                error.response?.data?.error ||
                "Failed to add URL"
            );
        }
    };

    return (
        <div className="form-container">
            <form className="url-form" onSubmit={handleSubmit}>
                <h2>Create Short URL</h2>

                {error && <p className="error">{error}</p>}

                <label>Title</label>

                <input
                    type="text"
                    placeholder="Enter URL title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Original URL</label>

                <input
                    type="url"
                    placeholder="https://example.com"
                    value={original_url}
                    onChange={(e) => setOriginalUrl(e.target.value)}
                    required
                />

                <button type="submit">Create Short URL</button>

                <Link to="/home">Cancel</Link>
            </form>
        </div>
    );
}

export default AddUrl;