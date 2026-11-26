import { Link, useParams } from "react-router-dom";
import { getPost, posts } from "../data";
import NotFound from "./NotFound";

export default function Article() {
  const { slug } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <p className="kicker">{post.category} · {post.dateLabel}</p>
          <h1>{post.title}</h1>
          <p className="lede">{post.excerpt}</p>
        </div>
      </header>
      <section>
        <div className="wrap">
          <div className="article-hero">
            <img src={post.image} alt="" />
          </div>
          <div className="article">
            {post.blocks.map((block, index) => {
              if (block.type === "h") return <h2 key={index}>{block.text}</h2>;
              if (block.type === "ul") {
                return (
                  <ul key={index}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={index}>{block.text}</p>;
            })}
            <p>
              <Link className="btn btn-line" to="/novini">Всички новини</Link>
            </p>
            <div className="story-grid" style={{ marginTop: 28 }}>
              {posts
                .filter((item) => item.slug !== post.slug)
                .slice(0, 3)
                .map((item) => (
                  <Link key={item.slug} to={`/novini/${item.slug}`} className="story">
                    <img src={item.image} alt="" />
                    <div>
                      <p className="meta">{item.category} · {item.dateLabel}</p>
                      <h3>{item.title}</h3>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
