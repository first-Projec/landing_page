import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center p-6 bg-black  shadow'>
      <h1 className='text-xl font-bold'>MyBrand</h1>
      <ul className='flex gap-5 '>
        <li className='bg-sky-500 hover:bg-sky-700 px-4 py-1 rounded '>Home</li>
        <li className='bg-sky-500 hover:bg-sky-700 px-4 py-1 rounded '>About</li>
        <li className='bg-sky-500 hover:bg-sky-700 px-4 py-1 rounded '>Picture</li>
        <li className='bg-sky-500 hover:bg-sky-700 px-4 py-1 rounded '>Contact</li>
      </ul>
    </nav>
  )
}

export default Navbar