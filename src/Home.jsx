import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <h2>MyArticle</h2>
        <p>
          Article site content refers to written pieces—such as blog posts,
          how-to guides, news updates, and reviews—published on websites or
          article submission platforms to inform readers, build authority, and
          drive search traffic.
        </p>
        <Link to="/articles" className="home-btn-link">
          <button className="home-btn">Read Articles</button>
        </Link>
      </div>

      <div className="home-image">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhq1b0aZz47zO_SDdwEfnkTvu77NdbzO75ocXbfFU_5Q&s=10"
          alt="Home Image"
        />
      </div>
    </section>
  );
}

export default Home;
