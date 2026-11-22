import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";

import api from "../services/api";
import { updateUrl } from "../../redux/slices/urlSlice";

function EditUrl() {
    const { id } = useParams();

    const urls = useSelector((state) => state.url.urls);

    const [title, setTitle] = useState("");
    const [original_url, setOriginalUrl] = useState("");
    const [error, setError] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const selectedUrl = urls.find(
            (item) => item.id === Number(id)
        );

        if (selectedUrl) {
            setTitle(selectedUrl.title);
            setOriginalUrl(selectedUrl.original_url);
        }
    }, [urls, id]);

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await api.put(`urls/edit/${id}/`, {
                title,
                original_url
            });

            dispatch(updateUrl(response.data));

            navigate("/home");
        } catch (error) {
            setError("Failed to update URL");
        }
    };

    return (
        <div className="form-container">
            <form className="url-form" onSubmit={handleUpdate}>
                <h2>Edit URL</h2>

                {error && <p className="error">{error}</p>}

                <label>Title</label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Original URL</label>

                <input
                    type="url"
                    value={original_url}
                    onChange={(e) => setOriginalUrl(e.target.value)}
                    required
                />

                <button type="submit">Update URL</button>

                <Link to="/home">Cancel</Link>
            </form>
        </div>
    );
}

export default EditUrl;