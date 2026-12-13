import {
  Briefcase,
  Code2,
  Eye,
  FileText,
  FolderKanban,
  GraduationCap,
  Hand,
  LayoutDashboard,
  Star,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { PortfolioActivityChart } from './components/portfolio-activity-chart'
import { RecentProjects } from './components/recent-projects'
import { SkillsBreakdown } from './components/skills-breakdown'
import { useGetBlogsQuery } from '@/features/blogs/api/blogs-api'
import { useGetProjectsQuery } from '@/features/projects/api/projects-api'
import { useGetExperiencesQuery } from '@/features/experiences/api/experiences-api'
import { useGetSkillsQuery } from '@/features/skills/api/skills-api'
import { useGetEducationListQuery } from '@/features/education/api/education-api'

export function Dashboard() {
  const { data: projects = [] } = useGetProjectsQuery()
  const { data: experiences = [] } = useGetExperiencesQuery()
  const { data: skills = [] } = useGetSkillsQuery()
  const { data: education = [] } = useGetEducationListQuery()
  // 100 is the API's page limit.
  const { data: blogs = [] } = useGetBlogsQuery({ limit: 100 })

  const totalViews = blogs.reduce((sum, b) => sum + (b.views ?? 0), 0)
  const totalClaps = blogs.reduce((sum, b) => sum + (b.claps ?? 0), 0)
  const mostViewed = [...blogs]
    .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
    .slice(0, 7)
    .map((b) => ({ title: b.title, views: b.views ?? 0 }))

  const activeExperiences = experiences.filter(
    (e) => e.status === 'active' || e.current
  ).length
  const featuredSkills = skills.filter((s) => s.featured).length
  const inProgressEducation = education.filter(
    (e) => e.status === 'in-progress' || e.current
  ).length

  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header>
        <Search className='me-auto' />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      {/* ===== Main ===== */}
      <Main>
        {/* Page heading */}
        <div className='mb-6 flex items-center gap-3'>
          <LayoutDashboard className='h-6 w-6 text-muted-foreground' />
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>Dashboard</h1>
            <p className='text-sm text-muted-foreground'>
              Your portfolio at a glance.
            </p>
          </div>
        </div>

        {/* Stats grid */}
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <StatCard
            title='Total Projects'
            value={String(projects.length)}
            delta={`${projects.filter((p) => p.featured).length} featured`}
            icon={FolderKanban}
            iconColor='text-blue-500'
          />
          <StatCard
            title='Work Experiences'
            value={String(experiences.length)}
            delta={`${activeExperiences} active roles`}
            icon={Briefcase}
            iconColor='text-emerald-500'
          />
          <StatCard
            title='Skills'
            value={String(skills.length)}
            delta={`${featuredSkills} featured`}
            icon={Code2}
            iconColor='text-violet-500'
          />
          <StatCard
            title='Education'
            value={String(education.length)}
            delta={`${inProgressEducation} in progress`}
            icon={GraduationCap}
            iconColor='text-amber-500'
          />
        </div>

        {/* Blog analytics */}
        <div className='mt-6 grid grid-cols-1 gap-4 lg:grid-cols-7'>
          <Card className='col-span-1 lg:col-span-4'>
            <CardHeader>
              <CardTitle>Most Viewed Articles</CardTitle>
              <CardDescription>All-time views</CardDescription>
            </CardHeader>
            <CardContent className='ps-2'>
              <PortfolioActivityChart data={mostViewed} />
            </CardContent>
          </Card>

          <Card className='col-span-1 lg:col-span-3'>
            <CardHeader>
              <CardTitle>Blog Stats</CardTitle>
              <CardDescription>All time</CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <BlogStatRow icon={FileText} label='Articles' value={blogs.length} />
              <BlogStatRow icon={Eye} label='Total Views' value={totalViews} />
              <BlogStatRow icon={Hand} label='Total Claps' value={totalClaps} />
              <BlogStatRow
                icon={Star}
                label='Featured Articles'
                value={blogs.filter((b) => b.featured).length}
              />
            </CardContent>
          </Card>
        </div>

        {/* Bottom row */}
        <div className='mt-6 grid grid-cols-1 gap-4 lg:grid-cols-7'>
          {/* Recent projects */}
          <Card className='col-span-1 lg:col-span-4'>
            <CardHeader>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>
                Your latest portfolio projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RecentProjects projects={projects} />
            </CardContent>
          </Card>

          {/* Skills breakdown */}
          <Card className='col-span-1 lg:col-span-3'>
            <CardHeader>
              <CardTitle>Skills Breakdown</CardTitle>
              <CardDescription>By category</CardDescription>
            </CardHeader>
            <CardContent>
              <SkillsBreakdown skills={skills} />
            </CardContent>
          </Card>
        </div>
      </Main>
    </>
  )
}

/* ─── Sub-components ──────────────────────────────────────────────── */

type StatCardProps = {
  title: string
  value: string
  delta: string
  icon: React.ComponentType<{ className?: string }>
  iconColor?: string
}

function StatCard({
  title,
  value,
  delta,
  icon: Icon,
  iconColor = 'text-muted-foreground',
}: StatCardProps) {
  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <CardTitle className='text-sm font-medium'>{title}</CardTitle>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </CardHeader>
      <CardContent>
        <div className='text-2xl font-bold'>{value}</div>
        <p className='text-xs text-muted-foreground'>{delta}</p>
      </CardContent>
    </Card>
  )
}

type BlogStatRowProps = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: number
}

function BlogStatRow({ icon: Icon, label, value }: BlogStatRowProps) {
  return (
    <div className='flex items-center gap-4'>
      <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted'>
        <Icon className='h-4 w-4 text-muted-foreground' />
      </div>
      <p className='min-w-0 flex-1 truncate text-sm font-medium'>{label}</p>
      <span className='text-sm font-bold'>{value.toLocaleString()}</span>
    </div>
  )
}
