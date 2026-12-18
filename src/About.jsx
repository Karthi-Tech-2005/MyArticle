import "./About.css";

function About() {
  return (
    <section className="page about-page page-animate">
      <div className="about-container">
        <div className="about-text">
          <h1>About Us</h1>
          <p>
            MyArticle is a platform where people can read and explore
            information articles. We share clear, practical guides and insights
            to help readers learn something new every day.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDjt6CCrz9VVgoYe4gltZ5NOJ3Kq9MvmKUDDGTZry31Q&s=10"
            alt="Person writing articles in a notebook with a fountain pen"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
