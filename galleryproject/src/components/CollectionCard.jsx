import React, { useState } from 'react'
import {Check, Trash2} from 'lucide-react'
import {useDispatch} from 'react-redux'
import { removeCollection } from '../redux/features/collectionSlice'

const CollectionCard = ({item}) => {

    const dispatch = useDispatch()

    const removeItem = (item) => {
        dispatch(removeCollection(item.id))

    }

  return (
    
        <div className='bg-white rounded-xl h-96  w-full sm:w-80 md:w-72 lg:w-80 xl:w-96 relative overflow-hidden group cursor-pointer'>
        
        {item.type === "photo" && (
        <img src={item.src} className="h-full w-full max-w-[384px] object-cover object-center group-hover:scale-105 transition-transform duration-100 ease-out" alt={item.title} loading='lazy' />
        )}

        {item.type === "video" && (
        <video
          src={item.src} className="h-full w-full max-w-[384px] object-cover object-center" loop muted autoPlay />
        )}
       
        <div className='absolute inset-0 bg-black/50 text-white p-4 flex flex-col justify-end opacity-0 translate-y-4 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 ease-out'>
            <div className='flex justify-between gap-5 items-center'>
                <p className='font-sm font-semibold capitalize'>{item.title}</p>
                <button onClick={() => removeItem(item)}  className={`bg-red-600 text-sm font-bold active:scale-95`}><Trash2 size={20}/></button>
                
            </div>
        </div>

    </div>
  )
}

export default CollectionCard
