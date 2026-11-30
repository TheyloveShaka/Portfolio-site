import type { Project } from '@/data/projects'

interface ProjectMediaProps {
  project: Project
  eager?: boolean
  size?: 'card' | 'hero'
}

const SCREEN = { width: 1280, height: 800 }
const PHONE = { width: 585, height: 1266 }

function Screen({ src, alt, eager, kind }: { src: string; alt: string; eager: boolean; kind: 'desk' | 'phone' }) {
  const dims = kind === 'desk' ? SCREEN : PHONE
  return (
    <img
      className="device__screen"
      src={src}
      alt={alt}
      width={dims.width}
      height={dims.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  )
}

function Laptop({ src, alt, eager, className = '' }: { src: string; alt: string; eager: boolean; className?: string }) {
  return (
    <div className={`device device--laptop ${className}`}>
      <div className="device__lid">
        <Screen src={src} alt={alt} eager={eager} kind="desk" />
      </div>
      <div className="device__deck" aria-hidden="true" />
    </div>
  )
}

function Phone({ src, alt, eager, className = '' }: { src: string; alt: string; eager: boolean; className?: string }) {
  return (
    <div className={`device device--phone ${className}`}>
      <Screen src={src} alt={alt} eager={eager} kind="phone" />
    </div>
  )
}

function ProjectMedia({ project, eager = false, size = 'card' }: ProjectMediaProps) {
  const base = `/projects/${project.id}`
  const desk = `${base}/screen.webp`
  const phone = `${base}/phone.webp`

  let device
  if (project.device === 'phone') {
    device = <Phone src={phone} alt={project.screenAlt} eager={eager} />
  } else if (project.device === 'display') {
    device = (
      <div className="device device--display">
        <Screen src={desk} alt={project.screenAlt} eager={eager} kind="desk" />
      </div>
    )
  } else if (project.device === 'combo') {
    device = (
      <>
        <Laptop src={desk} alt={project.screenAlt} eager={eager} className="device--combo-laptop" />
        <Phone src={phone} alt={`${project.title} on a phone`} eager={eager} className="device--combo-phone" />
      </>
    )
  } else {
    device = <Laptop src={desk} alt={project.screenAlt} eager={eager} />
  }

  return (
    <div className={`pmedia pmedia--${size} pmedia--${project.device}`}>
      <img
        className="pmedia__scene"
        src={`${base}/card.webp`}
        alt=""
        width={1200}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
      {device}
    </div>
  )
}

export default ProjectMedia
