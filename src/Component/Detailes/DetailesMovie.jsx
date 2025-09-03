import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function DetailesMovie() {

  const [detailes,setDetailes]=useState({})

  let {id}=useParams()

async  function getId(id) {
    let {data}=await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=bd7de1002d5d536889f2190d815dc7ec`)
  console.log(data);
  setDetailes(data)
  
  }


  useEffect(()=>{
getId(id)
  },[])
  return <>
  <div className="container mt-5 mb-5">
<div className="row">
  <div className="col-md-4">
    <img src={'https://image.tmdb.org/t/p/w500/'+detailes.poster_path} className='w-100 borderimg rounded rounded-5' alt="" />
  </div>
  <div className="col-md-8">
    <h3 className='py-2 '>TiTle : <span className='title'>{detailes.title}</span></h3>
   <h3 className='py-2 '>Tagline : <span className='title'>{detailes.tagline}</span></h3>
   <ul className='d-flex list-unstyled'>{detailes.genres?.map((x)=><div className='p-3 mx-2 rounded rounded-2 text-white bg'>{x.name}</div>)}</ul>
    <h3 className='py-2 '>Vote Average : <span className='title'>{detailes.vote_average}</span></h3>
    <h3 className='py-2 '>Vote Count : <span className='title'>{detailes.vote_count}</span></h3>
    <h3 className='py-2 '>Data : <span className='title'>{detailes.release_date}</span></h3>
    <h3 className='py-2 '>Over View : <span className='title'>{detailes.overview}</span></h3>

  </div>
</div>
  </div>
  
  </>
}
