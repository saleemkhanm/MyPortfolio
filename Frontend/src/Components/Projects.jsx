import { portfolio } from "../data/portfolio"

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="section-head">
        <p className="kicker">Projects</p>
        <h2 id="projects-title">Products and AI Automation I have built.</h2>
      </div>
      <ol className="projects">
        {portfolio.projects.map((project, index) => (
          <li key={project.title} className={project.featured ? "project featured" : "project"}>
            <p className="project-index">{String(index + 1).padStart(2, "0")}</p>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p className="summary">{project.summary}</p>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="tags" aria-label={`${project.title} stack`}>
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {(project.liveUrl || project.repoUrl) && (
                <p className="project-links">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      Live demo
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      View on GitHub
                    </a>
                  ) : null}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      {portfolio.githubUrl && (
        <p className="project-links">
          <a href={portfolio.githubUrl} target="_blank" rel="noopener noreferrer">
            See all my work on GitHub
          </a>
        </p>
      )}
    </section>
  )
}