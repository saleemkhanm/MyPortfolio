import { portfolio } from "../data/portfolio"

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero-copy">
        <p className="eyebrow rise">{portfolio.eyebrow}</p>
        <h1 id="hero-name" className="rise">
          {portfolio.name}
        </h1>
        <p className="role rise">{portfolio.role}</p>
        <p className="pitch rise">{portfolio.pitch}</p>
        <ul className="proof rise">
          {portfolio.proof.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="actions rise">
          <a className="btn btn-primary" href="#work">
            View work
          </a>
          <a className="btn btn-ghost" href={portfolio.cvUrl} target="_blank" rel="noopener noreferrer">
            Open CV
          </a>
        </div>
      </div>
      <div className="hero-foot">
        <span>Scroll</span>
      </div>
    </section>
  )
}
