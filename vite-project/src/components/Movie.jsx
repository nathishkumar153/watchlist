import React, { useEffect } from 'react'
import MovieCard from './MovieCard'

function Movie() {

  useEffect(()=>{
    axios.get(`https://api.themoviedb.org/3/tv/popular?api_key=0c5b80f171e9017a9cab9c16e70eeea5&language=en-US&page=2
`)
  })
  return (
    <div className='p-5'>
      <div className='text-center font-bold text-2xl'>
      Trending movie</div>
      
      <div className='flex flex-row justify-around flex-wrap'><MovieCard/>
      
      
      </div></div>
  )
}

export default Movie