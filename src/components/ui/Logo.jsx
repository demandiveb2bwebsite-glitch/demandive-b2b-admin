import { Link } from 'react-router-dom'
import logo1 from '../../assets/logo_icon.png'
import logo2 from '../../assets/logo_text.png'
export default function Logo({ className = '', variant = 'dark' }) {
  const isLight = variant === 'light'

  return (
    <Link
      to="/"
      aria-label="Demandive B2B Home"
      className={`inline-flex items-center gap-2.5 transition-opacity hover:opacity-95 group ${className}`}
    >
      <img src={logo1} alt="Logo Icon" className='h-10 w-auto' />
      <img src={logo2} alt="Logo Text" className={`h-9 w-auto ${isLight ? 'brightness-0 invert' : ''}`} />
    </Link>
  )
}


