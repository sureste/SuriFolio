export type MenuItem = {
  id: string
  label: string
  path: string
}

export const MENU_ITEMS = [
  { id: 'title', label: 'START', path: '/start' },
  { id: 'about', label: 'ABOUT ME', path: '/about' },
  { id: 'projects', label: 'PROJECTS', path: '/projects' },
  // { id: 'additional', label: 'ADDITIONAL', path: '/additional' },
  { id: 'contact', label: 'CONTACT', path: '/contact' },
  { id: 'title', label: 'EXIT', path: '/' },
] as const satisfies readonly MenuItem[]
