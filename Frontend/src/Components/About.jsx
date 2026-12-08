import { portfolio } from "../data/portfolio"

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section-head">
        <p className="kicker">About</p>
        <h2 id="about-title">Full-stack AI Engineer  work, from the screen to the API.</h2>
      </div>
      <div className="about">
        {portfolio.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
