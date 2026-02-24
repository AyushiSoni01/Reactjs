import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const Searchbar = () => {
    
    const [search, setSearch] = useState('')
    const dispatch = useDispatch()

    const handleSubmit = (e) => {
        e.preventDefault();

        dispatch(setQuery(search))

        setSearch('')
    }
  return (
    <div className='flex justify-center p-5 w-screen bg-gray-950/40'>
      <div className='p-2'>
        <input className='mr-2 border border-amber-500 p-3 rounded-xl w-sm' type="text" placeholder='Search...' value={search} onChange={(e)=>{setSearch(e.target.value)}} />
        <button onClick={(e)=>{handleSubmit(e)}} className='bg-amber-500'>Search</button>
      </div>
    </div>
  )
}

export default Searchbar
