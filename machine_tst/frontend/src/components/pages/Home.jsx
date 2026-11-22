import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import api from "../services/api";
import { setUrls, deleteUrl } from "../../redux/slices/urlSlice";

function Home() {
    const dispatch = useDispatch();

    const urls = useSelector((state) => state.url.urls);

    useEffect(() => {
        fetchUrls();
    }, []);

    const fetchUrls = async () => {
        try {
            const response = await api.get("urls/");

            dispatch(setUrls(response.data.urls));
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this URL?")) {
            return;
        }

        try {
            await api.delete(`urls/delete/${id}/`);

            dispatch(deleteUrl(id));
        } catch (error) {
            console.log(error);
            alert("Failed to delete URL");
        }
    };

    return (
        <div className="home-container">
            <div className="home-header">
                <div>
                    <h1>My URLs</h1>
                    <p>Manage all your shortened links</p>
                </div>

                <Link to="/add" className="add-button">
                    + Create URL
                </Link>
            </div>

            <div className="url-list">
                {urls.length === 0 ? (
                    <h3>No URLs found. Create your first short link!</h3>
                ) : (
                    urls.map((item) => (
                        <div className="url-card" key={item.id}>
                            <div className="url-info">
                                <h3>{item.title}</h3>

                                <p className="original-url">
                                    {item.original_url}
                                </p>

                                <a
                                    href={`http://127.0.0.1:8000/${item.short_url}/`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    http://127.0.0.1:8000/{item.short_url}
                                </a>

                                <p className="date">
                                    Created: {item.added_time}
                                </p>
                            </div>

                            <div className="url-actions">
                                <Link to={`/edit/${item.id}`} className="edit-button">
                                    Edit
                                </Link>

                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Home;