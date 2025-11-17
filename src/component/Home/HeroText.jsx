import React from 'react'
import Video from './Video'

const HeroText = () => {
  return (
    <div className='font-[font1] pt-5 text-center'>
        <div className='text-[9.5vw] uppercase flex justify-center items-center leading-[8vw]'>
            The spark for
        </div>
        <div className='text-[9.5vw] uppercase flex justify-center items-center leading-[8vw]'>
            all 
            <div className="video-wrapper w-[16vw] -mt-2.5 h-[7vw] rounded-full overflow-hidden">
                <Video className="w-full h-full object-cover" />
            </div>
            things
        </div>
        <div className='text-[9.5vw] uppercase flex justify-center items-center leading-[8vw]'>
            creative
        </div>
    </div>
  )
}

export default HeroText