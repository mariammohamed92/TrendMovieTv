import React, { useEffect, useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom';

export default function Tv() {
   const [tv,setTv]=useState([])

  async  function MovieTrend() {
        let {data}=await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=44ee5523e457e74020effc2bddc4592e`)
console.log(data.results);
setTv(data.results)
    }

    useEffect(()=>{
MovieTrend()
    },[])

  return<>
  <div className="container">
    <h1 className='bg text-center text-white mb-5 mt-5'>Tv Trend</h1>
    <div className="row">
        {tv.map((x)=><div className="col-md-3" key={x.id}>
                    <Link to={`/detailestv/${x.id}`}>

                    <div className="position-relative">
<img src={'https://image.tmdb.org/t/p/w500/'+x.poster_path} className='w-100 borderimg rounded rounded-5' alt="" />

{/* Hover */}
<div className="imglayer rounded rounded-5">
  <div className="imginfo">
    <h5>{x.name}</h5>
  </div>
</div>
{/* Vote */}
{x.vote_average?<div className=' p-2 position-absolute end-0 top-0 text-white bg'>{x.vote_average?.toFixed(1)}</div>:""}

</div>
<h4 className='title'>{x.name}</h4>
</Link>
        </div>
)}
    </div>
  </div>
  
  </>
}
