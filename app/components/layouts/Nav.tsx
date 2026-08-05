import * as userData from '~/content/data/user.json'
import * as siteData from '~/content/data/site.json'
import { Button } from '../ui/Button'
import { useTheme } from '~/context/ThemeContext'
import { Sun, Moon } from 'lucide-react'
import { Link } from 'react-router'

export function Navbar() {
  const { isDark, toggle } = useTheme()

  return (
    <header className='max-w-6xl mx-auto sticky top-0 left-0 right-0 bg-surface flex items-center justify-between flex-col sm:flex-row backdrop-blur-lg px-8 py-4 border-b-2 border-outline-variant/30 z-50'>
      <h2 className='text-2xl m-0 sm:text-headline-md font-bold text-primary tracking-wider flex h-full shrink-0 items-center'>
        {userData.name}
      </h2>

      <nav className="shrink-0 grow-0">
        <ul className="flex list-none flex-nowrap items-center justify-center ">
          {siteData.navigation.sections.map((navTitle) => (
            <li key={navTitle}>
              {/*<Button variant={'link'} size={'sm'} className='px-3 py-1 font-normal'>{navTitle}</Button>*/}
              <Link to={`#${navTitle}`} className='px-3 py-1 font-normal hover:text-primary hover:underline transition-colors duration-100'>{navTitle}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <Button variant={'ghost'} size={'icon'} onClick={toggle}>
        {isDark ? <Sun size={18} /> : <Moon size={18} /> }
      </Button>
    </header>
  )
}
