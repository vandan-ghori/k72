import React from 'react'
import Video from '../component/Home/Video'
import HeroText from '../component/Home/HeroText'
import BottomText from '../component/Home/BottomText'

const Home = () => {
  return (
    <div className='text-white'>
       <div className='h-screen w-screen fixed'>
        <Video />
       </div>

       <div className='flex justify-between flex-col h-screen w-screen relative'>
        <HeroText />
        <BottomText />
       </div>

    </div>
  )
}

export default Home