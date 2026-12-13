import type React from 'react'
import type { JSX } from 'react'

export type ContentSectionProps = {
  title: string
  desc: string
  children: React.JSX.Element
}

type SidebarNavItem = {
  href: string
  title: string
  icon: JSX.Element
}

export type SidebarNavProps = React.HTMLAttributes<HTMLElement> & {
  items: SidebarNavItem[]
}


