import { projectKindLabel } from '@/data/projects'
import type { ProjectKind } from '@/data/projects'

const NEUTRAL_KINDS: ReadonlySet<ProjectKind> = new Set<ProjectKind>(['company', 'commercial', 'client-in-progress', 'passion'])
interface ConceptBadgeProps {
  kind: ProjectKind
}

function ConceptBadge({ kind }: ConceptBadgeProps) {
  const label = projectKindLabel[kind]
  const neutral = NEUTRAL_KINDS.has(kind)
  return (
    <span className={neutral ? 'concept-badge concept-badge--neutral' : 'concept-badge'}>
      {label}
    </span>
  )
}

export default ConceptBadge
