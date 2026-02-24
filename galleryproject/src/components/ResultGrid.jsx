import { useDispatch, useSelector } from "react-redux"
import { fetchPhotos, fetchVideos } from "../api/mediaApi"
import { setQuery, setError, setLoading, setResults, clearResults } from "../redux/features/searchSlice"
import { useEffect } from "react"
import ResultCard from "./ResultCard"

const ResultGrid = () => {

    const dispatch = useDispatch()
    const {query, activeTab, results, loading, error} = useSelector((store) => store.search)

    useEffect(function(){
      const getData = async () => {
        dispatch(setLoading(true))

        try {
          if(!query) return;
          let data = []

      if(activeTab == 'photos'){
        const res = await fetchPhotos(query)        
        data = res.results.map((item) => ({
          id: item.id,
          title: item.alt_description,
          type: 'photo',
          thumbnail: item.urls.small,
          src: item.urls.full,
        }))
      }      
      if(activeTab == 'videos'){
        const res = await fetchVideos(query)
        data = res.videos.map((item) => ({
          id: item.id,
          type: 'video',
          title:item.user.name || 'video',
          thumbnail: item.image,
          src: item.video_files[0].link,
        }))
      }
      dispatch(setResults(data))
        } catch (error) {
          dispatch(setError(error.response?.data?.message || error.message || "Something went wrong!!"))
        }
    }
    getData()
    },[query, activeTab])

    if(error) return <h1>Error</h1>
    if(loading) return <h1>Loading...</h1>

  return (
    <div className="flex flex-wrap gap-5 overflow-auto px-10 justify-between mt-10">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <ResultCard item={item}/>
          </div>
        )
      })}
    </div>
  )
}

export default ResultGrid
