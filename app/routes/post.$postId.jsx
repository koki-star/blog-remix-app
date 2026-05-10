import { useNavigate, useParams } from "react-router";
import { posts } from "../data/posts";

export default function Post() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const id = Number(postId);
  const post = posts.find((entry) => entry.id === id);

  return (
    <section className="page-panel post-detail">
      {post ? (
        <article>
          <p className="section-label">Post</p>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </article>
      ) : (
        <article>
          <p className="section-label">Post</p>
          <h2>Post not found</h2>
          <p>The post you requested is not available.</p>
        </article>
      )}

      <button type="button" className="action-button" onClick={() => navigate("/")}>
        Return to Feed
      </button>
    </section>
  );
}
