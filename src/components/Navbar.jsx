import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="w-[1200px] bg-gray-100 rounded-xl mx-auto mt-4">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center items-center h-14 space-x-10">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-gray-600 hover:text-gray-900 transition-colors ${
                isActive ? 'text-black font-medium' : ''
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/pastes"
            className={({ isActive }) =>
              `text-gray-600 hover:text-gray-900 transition-colors ${
                isActive ? 'text-black font-medium' : ''
              }`
            }
          >
            Paste
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
