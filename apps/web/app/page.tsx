import { currentRole } from "@sk/site/profile"

export default function ExperiencePage() {
  return (
    <>
      <h1 className="sr-only">Experience</h1>
      <article className="entry">
        <h2>{currentRole.company}</h2>
        <p>{currentRole.title}</p>
        <small>June 2026 – Present</small>
        <p>Treasury Common Services Center (TCSC)</p>
        <p>I work on technical projects and modernization efforts.</p>
      </article>
      <article className="entry">
        <h2>Sidecar Health</h2>
        <p>Software Engineer Intern</p>
        <small>July – September 2025 and July – September 2024</small>
        <ul>
          <li>
            Built a containerized Next.js app that cut audit turnaround from about a week to 48
            hours.
          </li>
          <li>Deployed applications and services with AWS ECS, RDS, SDM and Amplify.</li>
          <li>Reworked authentication with WorkOS AuthKit.</li>
          <li>Triaged and fixed high-priority bugs.</li>
        </ul>
      </article>
    </>
  )
}
