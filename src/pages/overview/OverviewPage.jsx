import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Overviewpage.css";
function OverViewPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, toggleLoading] = useState(false);

  useEffect(() => {
    document.title = " Biogventure Alle posts";
  }, []);

  useEffect(() => {
    toggleLoading(true);
    setError(null);

    const fetchData = async () => {

      try {
        const response = await axios.get(
          "https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts",
          {
            headers: {
              "novi-education-project-id":
                "cc3fe423-f322-495b-95d9-0579d147a403",
            },
          }
        );
        console.log(response);

        setData(response.data);

      } catch (e) {
        console.error(e);
        setError(e.message);

      } finally {
        toggleLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {

    return <p className="loading-text">Laden...</p>;
  }

  if (error) {
    
    return (
      <div className="error-card">
        <p>Error: {error}</p>
        <Link to="/">← Terug naar Home</Link>
      </div>
    );
  }
  if (!data || data.length === 0) return <p>Geen posts gevonden.</p>;

  return (
    <>
      <h1>Bekijk alle 17 posts op het platform</h1>
      <ul className="posts-list">
        {data.map((post) => (
          <li key={post.id}>
            <Link to={`/post/${post.id}`}>
              <div className="post">
                <h2 className="post-title">{post.title}</h2>
                <p className="author">{`(${post.author})`}</p>
                <p>
                  {post.comments} reacties- {post.shares} keer gedeeld
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default OverViewPage;
