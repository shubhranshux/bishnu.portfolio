import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

/**
 * Back button used on all project detail pages.
 * Sets sessionStorage flags so Home skips the intro loader
 * and scrolls directly to the "projects" section.
 */
export default function ProjectBackButton() {
  const navigate = useNavigate()

  function handleBack() {
    sessionStorage.setItem('skipLoader', '1')
    sessionStorage.setItem('scrollTo', 'projects')
    navigate('/')
  }

  return (
    <button
      onClick={handleBack}
      className="flex items-center gap-2 text-sm font-medium text-[#a1a1aa] hover:text-[#ededed] transition-colors duration-200 group cursor-pointer"
    >
      <ArrowLeft
        size={16}
        className="group-hover:-translate-x-1 transition-transform duration-200"
      />
      Back
    </button>
  )
}
