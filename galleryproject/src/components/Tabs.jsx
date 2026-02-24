import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/searchSlice'

const Tabs = () => {

    const tabs = ['photos', 'videos']

    const dispatch = useDispatch()
    const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex justify-center gap-x-15 p-5'>
      {tabs.map((elem, id) => {
        return <button key={id} onClick={()=>{dispatch(setActiveTab(elem))}} className={`${activeTab == elem? 'bg-amber-700': 'bg-amber-500'} uppercase active:scale-95 transition-colors duration-200 ease-in-out`}>{elem}</button>
      })}
    </div>
  )
}

export default Tabs
