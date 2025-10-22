import { useEffect, useState } from "react";
import "./PostPage.css";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

function PostPage() {
  const { postId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get("https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts",
          {
            headers: {
              "novi-education-project-id":
                "cc3fe423-f322-495b-95d9-0579d147a403",
            },
          })
        const posts = response.data.find((post) => post.id === Number(postId))

        setData(posts);
      } catch (e) {
        console.error(e);
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId]);

  useEffect(() => {
    document.title = data ? `Blogventure - ${data.title}` : "Blogventure";
  }, [data]);

  const deletePost = async () => {
    try {
      const response = await axios.delete(
        `https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts/${postId}`,
        {
          headers: {
            "novi-education-project-id": "cc3fe423-f322-495b-95d9-0579d147a403",
          },
        }
      );

      console.log(response)
      navigate("/alle-posts")
     }
    catch (e) {
      console.error(e);
    }
  }

  // Function to format the date
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("nl-NL", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  if (loading) {
    return <p className="loading-text">Laden...</p>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/alle-posts">← Terug naar overzicht</Link>
      </div>
    );
  }

  return (
    <div className="post-page-container">
      <div className="post-content">
        {data ? (
          <article className="post-detail">
            <h1 className="post-detail-title">{data.title}</h1>
            <p className="post-subtitle">{data.subtitle}</p>
            <p className="post-meta">
              Geschreven door {data.author} op {formatDate(data.created)}
            </p>
            <p className="post-read-time">⏱ {data.readTime} minuten lezen</p>

            <div className="post-body">
              <p>{data.content}</p>
            </div>

            <p className="post-stats">
              {data.comments} reacties - {data.shares} keer gedeeld
            </p>

            <div className="post-actions">
              <Link to="/alle-posts" className="back-link">
                ← Terug naar de overzichtspagina
              </Link>
              <button className="delete-button" onClick={deletePost}>
                Delete post
              </button>
            </div>
            
          </article>
        ) : (
          <p>Post niet gevonden...</p>
        )}
      </div>

      <footer className="footer">
        <p>Blogventure © 2023 - ontwikkeld voor NOVI Hogeschool</p>
      </footer>
    </div>
  );
}

export default PostPage;
