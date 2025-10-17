import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav() {
  return (
    <nav>
      <ul>
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/skills">Skills</NavLink></li>
        <li><NavLink to="/certifications">Certifications</NavLink></li>
        <li><NavLink to="/hobbies">Hobbies</NavLink></li>
      </ul>
    </nav>
  )
}
