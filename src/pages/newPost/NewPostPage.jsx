import { useEffect, useState } from "react";
import "./NewPostPage.css";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { calculateReadTime } from "../../helpers/calculateReadTime";
import axios from "axios";

function NewPostPage() {
  useEffect(() => {
    document.title = "Nieuwe post maken";
  }, []);


  const {
    register,
    handleSubmit,
    formState: { errors },
    } = useForm();

  const [loading, toggleLoading] = useState(false);
  const [error, setError] = useState(null);
  const [createdPost, setCreatedPost] = useState(null);

  async function onSubmit(data) {
    // Enrich the data
    const enrichedData = {
      ...data,
      title: data.title,
      subtitle: data.subtitle,
      content: data.content,
      author: data.author,
      created: new Date().toISOString(), // ISO timestamp
      readTime: calculateReadTime(data.content),
      comments: 0,
      shares: 0,
    };

    toggleLoading(true);
    setError(null);
    setCreatedPost(null);

    try {
      const response = await axios.post(
        "https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts",
        enrichedData,
        {
          headers: {
            "novi-education-project-id": "cc3fe423-f322-495b-95d9-0579d147a403",
          },
        }
      );

      console.log(response);
      setCreatedPost(response.data)
     
    } catch (e) {
      console.error(e);
      setError("Er is iets misgegaan bij het toevoegen van de post");
    } finally {
      toggleLoading(false);
    }
  }

  return (
    <>
      {!createdPost ? (
        <div className="new-post-container">
          <h1>Post Toevoegen</h1>

          {error && <div className="error-message">{error}</div>}

          {loading && <p className="loading-text">Laden...</p>}

          <form onSubmit={handleSubmit(onSubmit)} className="post-form">
            <div className="form-group">
              <label htmlFor="title">Titel</label>
              <input
                type="text"
                id="title"
                {...register("title", {
                  required: "Titel is verplicht",
                  minLength: {
                    value: 3,
                    message: "Titel moet minimaal 3 karakters bevatten",
                  },
                })}
              />
              {errors.title && (
                <span className="error">{errors.title.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="subtitle">Subtitel</label>
              <input
                type="text"
                id="subtitle"
                {...register("subtitle", {
                  required: "Subtitel is verplicht",
                })}
              />
              {errors.subtitle && (
                <span className="error">{errors.subtitle.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="author">Naam en Achternaam</label>
              <input
                type="text"
                id="author"
                {...register("author", {
                  required: "Naam en achternaam zijn verplicht",
                })}
              />
              {errors.author && (
                <span className="error">{errors.author.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="content">Blogpost</label>
              <textarea
                id="content"
                rows="10"
                {...register("content", {
                  required: "Blogpost inhoud is verplicht",
                  minLength: {
                    value: 300,
                    message: "Blogpost moet minimaal 300 karakters bevatten",
                  },
                  maxLength: {
                    value: 2000,
                    message: "Blogpost mag maximaal 2000 karakters bevatten",
                  },
                })}
              />
              {errors.content && (
                <span className="error">{errors.content.message}</span>
              )}
            </div>

            <button type="submit" className="submit-button">
              Toevoegen
            </button>
          </form>
        </div>
      ) : (
        <div className="success-container">
          {" "}
          <h1>Success!</h1>
          <p>
            {" "}
            <Link to={`/post/${createdPost.id}`}>
              {" "}
              De blogpost is succesvol toegevoegd. Click hier om deze te bekijken.
            </Link>
          </p>
        </div>
      )}
    </>
  );
}

export default NewPostPage;
