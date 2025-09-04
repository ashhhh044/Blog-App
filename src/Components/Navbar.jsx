import React from 'react'
import {Link} from 'react-router-dom'

function Navbar() {
  return (
    <>
      <nav className="bg-[var(--color-card-bg)] rounded-lg mb-4">
        <div className="h-16 items-center flex justify-between p-4">
          <div className="text-3xl text-[var(--color-accent)] font-bold">Blog App</div>
          <ul className="">
            <li>
              <Link to="/" className="text-lg font-semibold text-[var(--color-text)] px-4">
                Home
              </Link>
            </li>
          </ul>
        </div>
    </nav>

      
    </>
  )
}

export default Navbar
