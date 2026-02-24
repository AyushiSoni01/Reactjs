import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import {clearCollection} from '../redux/features/collectionSlice'

const CollectionPage = () => {

  const collection = useSelector((store) => store.collection.items)
  const dispatch = useDispatch()

  const clear = () => {
    dispatch(clearCollection())
  }

  return (
    <div>
      <div className='flex justify-between font-medium items-center px-6 py-5'>
        <h2>Your Collection</h2>
        <button onClick={() => clear()} className='bg-amber-500 rounded active:scale-95'>Clear Collection</button>
      </div>
    <div className='flex gap-9 px-5 py-5 flex-wrap overflow-x-hidden w-full no-scrollbar'>
      {collection.map((item, idx) => {
        return (
           <CollectionCard key={idx} item={item} />
        )
      })}
    </div>
    </div>
  )
}

export default CollectionPage
