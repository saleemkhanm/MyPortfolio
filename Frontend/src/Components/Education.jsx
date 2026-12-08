import { portfolio } from "../data/portfolio"

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="section-head">
        <p className="kicker">Education</p>
        <h2 id="education-title">Computer Science, then a Full-Stack MERN with AI course.</h2>
      </div>
      <ul className="education">
        {portfolio.education.map((item) => (
          <li key={item.school}>
            <p className="period">{item.period}</p>
            <h3>{item.credential}</h3>
            <p>
              {item.school}
              <span> · {item.place}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
