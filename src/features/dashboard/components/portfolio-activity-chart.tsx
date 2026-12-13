import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type ArticleViews = { title: string; views: number }

export function PortfolioActivityChart({ data }: { data: ArticleViews[] }) {
  if (data.length === 0) {
    return <p className='text-sm text-muted-foreground'>No articles yet.</p>
  }

  return (
    <ResponsiveContainer width='100%' height={280}>
      <BarChart
        data={data}
        margin={{ top: 4, right: 16, left: -8, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray='3 3' className='stroke-muted' />
        <XAxis
          dataKey='title'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(title: string) =>
            title.length > 12 ? `${title.slice(0, 12)}…` : title
          }
        />
        <YAxis
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: 'var(--popover)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            fontSize: '12px',
          }}
          labelStyle={{ color: 'var(--foreground)' }}
          cursor={{ fill: 'var(--muted)' }}
        />
        <Bar
          dataKey='views'
          name='Views'
          fill='var(--primary)'
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
