import { useEffect, useRef } from 'react'
import { TbArrowRight, TbBrandGithub, TbExternalLink, TbLock } from 'react-icons/tb'
import Window from './Window'
import ConceptBadge from '@components/ConceptBadge'
import ProjectMedia from '@components/projects/ProjectMedia'
import { useWindows } from '@contexts/WindowsContext'
import { projects } from '@/data/projects'
import type { Project } from '@/data/projects'
import { projectSlices } from '@/data/projectShots'
import type { ProjectSlice } from '@/data/projectShots'

const hostOf = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function SliceShot({ project, slice }: { project: Project; slice: ProjectSlice }) {
  if (slice.kind === 'phones') {
    return (
      <div className="prow__phones">
        {slice.srcs.map((src, i) => (
          <div key={src} className="device device--phone prow__phone">
            <img
              className="device__screen"
              src={src}
              alt={i === 0 ? `${project.title} vault door on a phone` : `${project.title} plot detail on a phone`}
              width={slice.width}
              height={slice.height}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="prow__frame">
      <img
        src={slice.src}
        alt={`${project.title}, ${slice.label.toLowerCase()} section`}
        width={slice.width}
        height={slice.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

function ProjectViewer() {
  const { caseStudyWindow, selectedCaseStudyId, openCaseStudy, closeWindow, isWindowFocused } = useWindows()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const paneRef = useRef<HTMLDivElement>(null)

  const index = Math.max(0, projects.findIndex((p) => p.id === selectedCaseStudyId))
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const slices = projectSlices[project.id] ?? []

  useEffect(() => {
    paneRef.current?.scrollTo({ top: 0 })
    let frame = 0
    let attempts = 0
    const tryFocus = () => {
      const root = document.getElementById('window-caseStudy')
      const hidden = root ? getComputedStyle(root).visibility === 'hidden' : true
      if (!hidden) {
        titleRef.current?.focus({ preventScroll: true })
        return
      }
      attempts += 1
      if (attempts < 30) frame = requestAnimationFrame(tryFocus)
    }
    frame = requestAnimationFrame(tryFocus)
    return () => cancelAnimationFrame(frame)
  }, [project.id, caseStudyWindow.visibility])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isWindowFocused('caseStudy')) closeWindow('caseStudy')
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [closeWindow, isWindowFocused])

  return (
    <Window window={caseStudyWindow} innerScroll caption={project.title}>
      <div className="explorer-content pview">
        <div className="pview__bar">
          <div className="pview__name">
            <h2 ref={titleRef} tabIndex={-1} className="pview__title">
              {project.title}
            </h2>
            <ConceptBadge kind={project.kind} />
          </div>
          <div className="pview__actions">
            <a className="btn-primary pview__btn" href={project.live} target="_blank" rel="noreferrer">
              <TbExternalLink aria-hidden="true" /> Live site
            </a>
            {project.repo ? (
              <a className="btn-secondary pview__btn" href={project.repo} target="_blank" rel="noreferrer">
                <TbBrandGithub aria-hidden="true" /> Repo
              </a>
            ) : (
              <span className="pview__private" title={project.repoPrivate ? 'This repository is private' : 'No public repository'}>
                <TbLock aria-hidden="true" /> {project.repoPrivate ? 'Private repo' : 'No public repo'}
              </span>
            )}
          </div>
        </div>
        <div className="explorer-address-row pview__address">
          <span className="explorer-address-row__label">Address</span>
          <a className="pview__url" href={project.live} target="_blank" rel="noreferrer">
            {hostOf(project.live)}
          </a>
        </div>

        <div ref={paneRef} className="explorer-pane pview__pane" key={project.id}>
          <header className="pview__head">
            <p className="pview__intro">{project.intro}</p>
            <p className="pview__stack">
              {project.platform} · {project.stack.join(', ')}
            </p>
          </header>

          <div className="pview__hero">
            <ProjectMedia project={project} eager size="hero" />
          </div>

          <ol className="prows">
            {slices.map((slice, i) => {
              const story = project.stories[i]
              const side = i % 2 === 0 ? 'left' : 'right'
              return (
                <li key={slice.kind === 'page' ? slice.src : slice.label} className={`prow prow--${side} prow--${slice.kind}`}>
                  <figure className="prow__shot">
                    <SliceShot project={project} slice={slice} />
                    <figcaption className="prow__file">
                      {project.id}.png · {slice.label}
                    </figcaption>
                  </figure>
                  {story && (
                    <div className="prow__note">
                      <p className="prow__step">
                        {String(i + 1).padStart(2, '0')} / {String(slices.length).padStart(2, '0')}
                      </p>
                      <h3 className="prow__heading">{story.heading}</h3>
                      <p className="prow__body">{story.body}</p>
                    </div>
                  )}
                </li>
              )
            })}
          </ol>

          <footer className="pview__end">
            <button type="button" className="btn-secondary pview__btn" onClick={() => openCaseStudy(next.id)}>
              Next: {next.title} <TbArrowRight aria-hidden="true" />
            </button>
          </footer>
        </div>
        <div className="explorer-status-strip">
          {slices.length} sections · {project.platform}
        </div>
      </div>
    </Window>
  )
}

export default ProjectViewer
