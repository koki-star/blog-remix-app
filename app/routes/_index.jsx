import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Index() {
  return (
    <section className="page-panel">
      <div className="page-intro">
        <p className="section-label">Home Feed</p>
        <h2>Latest posts</h2>
        <p>Browse the current blog posts and open any title to read more.</p>
      </div>
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id} className="post-card">
            <Link to={`/post/${post.id}`} className="post-link">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
