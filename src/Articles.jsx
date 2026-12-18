import "./Articles.css";

function Articles() {
  const articles = [
    {
      id: 1,
      title: "Introduction to React JS",
      description: "Learn React JS from basics.",
    },
    {
      id: 2,
      title: "JavaScript Fundamentals",
      description: "Understand JavaScript concepts.",
    },
    {
      id: 3,
      title: "HTML and CSS",
      description: "Learn website development.",
    },
  ];

  return (
    <section className="page">
      <div className="page-header">
        <h1>Our Articles</h1>
      </div>

      <div className="article-container">
        {articles.map((article) => (
          <article className="article-card" key={article.id}>
            <h2>{article.title}</h2>
            <p>{article.description}</p>
            <button className="read-more-btn">Read More</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Articles;
