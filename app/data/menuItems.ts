export type MenuItem = {
  id: string
  label: string
  path: string
}

export const MENU_ITEMS = [
  { id: 'title', label: '> START', path: '/' },
  { id: 'about', label: '> CHARACTER', path: '/about' },
  { id: 'projects', label: '> INVENTORY', path: '/projects' },
  { id: 'skills', label: '> STATS', path: '/skills' },
  { id: 'contact', label: '> TRANSMIT', path: '/contact' },
] as const satisfies readonly MenuItem[]
