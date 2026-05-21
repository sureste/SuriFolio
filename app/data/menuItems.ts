export type MenuItem = {
  id: string
  label: string
  path: string
}

export const MENU_ITEMS = [
  { id: 'title', label: 'START', path: '/start' },
  { id: 'about', label: 'ABOUT ME', path: '/about' },
  { id: 'projects', label: 'PROJECTS', path: '/projects' },
  { id: 'skills', label: 'ADDITIONAL', path: '/skills' },
  { id: 'contact', label: 'EXIT', path: '/' },
] as const satisfies readonly MenuItem[]
