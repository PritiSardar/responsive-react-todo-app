import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-slate-800 text-white py-2'>
        <div className="logo">
            <span className='font-bold text-2xl mx-9'>TaskNest</span>
        </div>
        <ul className='flex gap-2 mx-9'>
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>My tasks</li>
        </ul>
    </nav>
  )
}

export default Navbar
