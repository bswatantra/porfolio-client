import { ExternalLink } from 'lucide-react'
import { IconGithub } from '@/assets/brand-icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { statuses } from '@/features/projects/data/data'
import type { Project } from '@/features/projects/schemas'

/** `projects` must already be newest first, which is how the API returns them. */
export function RecentProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className='text-sm text-muted-foreground'>No projects yet.</p>
  }

  return (
    <ul className='divide-y divide-border'>
      {projects.slice(0, 4).map((project) => (
        <li
          key={project.id}
          className='flex items-start gap-3 py-3 first:pt-0 last:pb-0'
        >
          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <span className='text-sm font-medium'>{project.title}</span>
              <Badge variant='secondary' className='text-xs'>
                {statuses.find((s) => s.value === project.status)?.label ??
                  project.status}
              </Badge>
            </div>
            <p className='mt-0.5 line-clamp-1 text-xs text-muted-foreground'>
              {project.description}
            </p>
            <div className='mt-1.5 flex flex-wrap gap-1'>
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className='rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground'
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className='flex shrink-0 gap-1'>
            {project.repoUrl && (
              <Button variant='ghost' size='icon' className='h-7 w-7' asChild>
                <a href={project.repoUrl} target='_blank' rel='noreferrer'>
                  <IconGithub className='h-3.5 w-3.5' />
                  <span className='sr-only'>GitHub</span>
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button variant='ghost' size='icon' className='h-7 w-7' asChild>
                <a href={project.liveUrl} target='_blank' rel='noreferrer'>
                  <ExternalLink className='h-3.5 w-3.5' />
                  <span className='sr-only'>Live</span>
                </a>
              </Button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
