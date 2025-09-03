import React from 'react'
import Movie from './Movie'
import Tv from './Tv'

export default function Home() {
  return <>
  <div className="container">
    <div className="row">
        <div className="col-md-6">
            <Movie/>
        </div>
    <div className="col-md-6">
        <Tv/>
    </div>

    </div>
  </div>
  
  </>
}
