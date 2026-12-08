import { portfolio } from "../data/portfolio"

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="section-head">
        <p className="kicker">Contact</p>
        <h2 id="contact-title">If the work fits, write or call.</h2>
      </div>
      <ul className="contact-list">
        <li>
          <span>Email</span>
          <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
        </li>
        <li>
          <span>Phone & WhatsUp </span>
          <a href={`tel:${portfolio.phone.replace(/\s/g, "")}`}>{portfolio.phone}</a>
        </li>
        <li>
          <span>Based in</span>
          <p>{portfolio.location}</p>
        </li>
        {portfolio.linkedinUrl ? (
          <li>
            <span>LinkedIn</span>
            <a href={portfolio.linkedinUrl} target="_blank" rel="noopener noreferrer">
              Profile
            </a>
          </li>
        ) : null}
        {portfolio.githubUrl ? (
          <li>
            <span>GitHub</span>
            <a href={portfolio.githubUrl} target="_blank" rel="noopener noreferrer">
              Profile
            </a>
          </li>
        ) : null}
      </ul>
      <a className="btn btn-primary" href={portfolio.cvUrl} target="_blank" rel="noopener noreferrer">
        Open CV
      </a>
    </section>
  )
}
