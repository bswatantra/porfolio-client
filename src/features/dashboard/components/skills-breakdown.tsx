import { categories } from '@/features/skills/data/data'
import type { Skill } from '@/features/skills/schemas'

export function SkillsBreakdown({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) {
    return <p className='text-sm text-muted-foreground'>No skills yet.</p>
  }

  const rows = categories
    .map((category) => ({
      ...category,
      count: skills.filter((s) => s.category === category.value).length,
    }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count)

  return (
    <div className='space-y-3'>
      {rows.map((row) => {
        const pct = Math.round((row.count / skills.length) * 100)
        return (
          <div key={row.value} className='space-y-1'>
            <div className='flex items-center justify-between text-xs'>
              <span className='font-medium text-foreground'>{row.label}</span>
              <span className='text-muted-foreground'>
                {row.count} skill{row.count !== 1 ? 's' : ''} &middot; {pct}%
              </span>
            </div>
            <div className='h-2 w-full overflow-hidden rounded-full bg-muted'>
              <div
                className='h-2 rounded-full bg-primary'
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )
      })}
      <p className='pt-1 text-xs text-muted-foreground'>
        {skills.length} skills across {rows.length} categories
      </p>
    </div>
  )
}
