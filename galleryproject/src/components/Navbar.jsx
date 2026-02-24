import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center bg-blue-900 h-15 w-screen px-6'>
        <h2 className='font-medium text-lg'>Media Search</h2>
        <div className='flex justify-between w-40'>
            <Link to='/' className='bg-amber-500 font-medium text-sm text-white px-3 py-2 rounded'>Search</Link>
            <Link to='/collection' className='bg-amber-500 font-medium text-sm text-white px-3 py-2 rounded'>Collection</Link>
        </div>
    </div>
  )
}

export default Navbar
