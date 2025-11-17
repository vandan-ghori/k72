import React from 'react'
import myvideo from '../../assets/69496b2d.mp4'

const Video = () => {
  return (
    <div className='h-full w-full object-cover'>
        <video autoPlay loop muted className='h-full w-full object-cover' src={myvideo}> </video>
    </div>
  )
}

export default Video