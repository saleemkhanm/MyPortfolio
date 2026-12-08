import { portfolio } from "../data/portfolio"

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="section-head">
        <p className="kicker">Skills</p>
        <h2 id="skills-title">MERN stack, plus the AI tools around it.</h2>
      </div>
      <div className="skill-grid">
        {portfolio.skills.map((group) => (
          <article key={group.label} className="skill-group">
            <h3>{group.label}</h3>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
