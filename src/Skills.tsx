const groups = [
  ['Software', 'JavaScript, Python, Java, PHP, C++, HTML5, CSS3, React, Node.js, Flask, Django, Jinja, APIs, Postman'],
  ['Infrastructure', 'DevOps, CI/CD, infrastructure as code, automation, configuration management, cloud services, Docker, containerization, AWS (Athena, Cognito, S3, IAM), Bitbucket'],
  ['Data & observability', 'SQL, NoSQL, PostgreSQL, TimescaleDB 2.0, MySQL, MongoDB, monitoring & logging, data analytics & reporting, Grafana, Looker'],
  ['Delivery', 'Software development lifecycle, Agile, quality assurance, risk management, process improvement, problem solving, code review, Shortcut'],
  ['Support & teamwork', 'Customer support, technical documentation, cross-functional collaboration, team leadership, teaching, Zendesk, Helpjuice, Confluence, Microsoft Office, Google Workspace'],
]

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="eyebrow">02 / Toolkit</div>
      <h2>Skills</h2>
      <div className="skill-layout">
        <div className="cloud" aria-hidden="true">
          <div><small>Grafana</small> React <small>Flask</small></div>
          <div>AWS <strong>Python</strong> Docker</div>
          <div><b>SQL</b> <strong>JavaScript</strong></div>
          <div><strong>DevOps</strong> <b>Analytics</b></div>
          <div>Node.js <b>Automation</b> Java</div>
          <div><small>MongoDB</small> CI/CD <small>PostgreSQL</small></div>
        </div>
        <div>
          {groups.map(([name, text], i) => (
            <details key={name} open={i === 0}>
              <summary>{name}</summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
