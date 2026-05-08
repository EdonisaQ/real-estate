import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-[#00b894] text-[#0b1a3a] shadow-[0_0_6px_#00b894]"
        : "text-gray-200 hover:text-[#00b894]"
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-[#00b894]/20 bg-[#0b1a3a]">
      <div className="mx-auto flex items-center justify-between max-w-6xl px-4 py-4">
        <div className="flex items-center gap-2">
          <img
            src="images.png"  
            alt="Unity Tech Hub Logo"
            className="h-10 w-auto"
          />
          <h1 className="text-[#00b894] font-semibold text-lg tracking-wide">
            Unity Tech Hub
          </h1>
        </div>
        <nav className="hidden md:flex gap-2">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/aboutus" className={linkClass}>AbouUs</NavLink>
          <NavLink to="/trainings" className={linkClass}>Trainings</NavLink>
          <NavLink to="/ourteam" className={linkClass}>OurTeam</NavLink>
        </nav>
        <button
          className="md:hidden text-gray-200 hover:text-[#00b894]"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden flex flex-col gap-2 px-4 pb-4 bg-[#0b1a3a]">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/properties" className={linkClass}>Properties</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
          <NavLink to="/register" className={linkClass}>Register</NavLink>
        </nav>
      )}
    </header>
  )
}

export default Navbar
