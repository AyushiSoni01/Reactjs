import React, { useState } from 'react'
import {Bookmark, Check} from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { addCollection, addedToast, removeCollection } from '../redux/features/collectionSlice'

const ResultCard = ({item}) => {

  const [save, setSave] = useState(false)
  const dispatch = useDispatch()

  const saved = useSelector((store) => store.collection.items)
  const isSaved = saved.some(
    saved => saved.id == item.id
  )

  const saveItem = (item) => {
    if(isSaved){
      dispatch(removeCollection(item.id))
      setSave(false)
    }else{
      dispatch(addCollection(item))
      dispatch(addedToast())
      setSave(true)
    }
  }

  return (
    <div className='bg-white rounded-xl h-96 w-96 relative overflow-hidden group cursor-pointer'>
        {item.type === "photo" && (
        <img src={item.src} className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-100 ease-out" alt={item.title} loading='lazy' />
      )}

      {item.type === "video" && (
        <video
          src={item.src} className="h-full w-full object-cover object-center" loop muted autoPlay />
      )}
        {/* <div className='absolute bottom-0 text-white bg-linear-to-t from-black/80 via-black/40 to-transparent w-full px-2 py-1'>
            <h2 className='text-sm font-semibold'>{item.title}</h2>
        </div> */}
        <div className='absolute inset-0 bg-black/50 text-white p-4 flex flex-col justify-end opacity-0 translate-y-4 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 ease-out'>
            <div className='flex justify-between gap-5 items-center'>
                <p className='font-sm font-semibold capitalize'>{item.title}</p>
                <button onClick={()=>{saveItem(item)}} className={`${save? 'bg-green-600' : 'bg-blue-600'} text-sm font-bold active:scale-95`}>{save? <Check size={20}/> : <Bookmark size={20}/>}</button>
            </div>
        </div>
    </div>
  )
}

export default ResultCard
