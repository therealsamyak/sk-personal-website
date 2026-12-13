import { projects } from "@/config/projects"

export const metadata = { title: "Projects" }

export default function ProjectsPage() {
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      {projects.map((project) => (
        <article key={project.link} className="entry">
          <h2>
            <a href={project.link}>
              {project.title} <span aria-hidden="true">↗</span>
            </a>
          </h2>
          <p>{project.description}</p>
          <small>{project.tags.join(" · ")}</small>
        </article>
      ))}
    </>
  )
}
