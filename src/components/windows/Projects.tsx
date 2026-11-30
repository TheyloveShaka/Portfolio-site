import type { CSSProperties } from 'react'
import Window from './Window'
import ConceptBadge from '@components/ConceptBadge'
import ProjectMedia from '@components/projects/ProjectMedia'
import { useWindows } from '@contexts/WindowsContext'
import { projects } from '@/data/projects'

function ProjectsFolder() {
  const { caseStudiesWindow, openCaseStudy } = useWindows()

  return (
    <Window window={caseStudiesWindow} innerScroll>
      <div className="explorer-content">
        <div className="explorer-menu-row" aria-hidden="true">
          File Edit View Favorites Tools Help
        </div>
        <div className="explorer-address-row">
          <span className="explorer-address-row__label">Address</span>
          Portfolio / Projects
        </div>
        <div className="explorer-pane projects-pane">
          <div className="pgrid">
            <header className="pgrid__head">
              <p className="pgrid__eyebrow">
                <span className="pgrid__spark" aria-hidden="true">✦</span>
                Some recent projects
              </p>
              <h2 className="pgrid__title">Selected work that delivers results</h2>
            </header>

            {projects.map((project, index) => (
              <article
                key={project.id}
                className="pcard"
                style={{ '--row': Math.floor(index / 2) + 2 } as CSSProperties}
              >
                <div className="pcard__frame">
                  <ProjectMedia project={project} eager={index < 2} />
                  <div className="pcard__file">{project.id}.png</div>
                </div>
                <h3 className="pcard__title">
                  <button type="button" className="pcard__open" onClick={() => openCaseStudy(project.id)}>
                    {project.title}
                  </button>
                </h3>
                <p className="pcard__summary">{project.summary}</p>
                <p className="pcard__meta">
                  <ConceptBadge kind={project.kind} />
                  <span>{project.platform}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
        <div className="explorer-status-strip">{projects.length} projects</div>
      </div>
    </Window>
  )
}

export default ProjectsFolder
